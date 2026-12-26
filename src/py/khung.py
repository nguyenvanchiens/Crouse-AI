"""Khung chạy và chấm bài tập Python của Tuyến AI.

Chạy trong trình duyệt (Pyodide) và trong scripts/test-python.mjs, cùng một file này.
Mỗi bài tập có đoạn `tests` viết bằng các hàm sau:

    @ca("Tên ca thử")          khai báo một ca, thân hàm raise hoặc assert khi sai
    lay("ten")                 lấy hàm/biến trong bài làm, báo dễ hiểu nếu chưa có
    thu(f, (đối số,), mong)    gọi f và so kết quả, tự viết lời giải thích khi sai
    gan(a, b, eps)             so hai số gần bằng nhau
    hong("lý do")              đánh trượt ca hiện tại với lời giải thích
    ra, dong_ra                phần chương trình đã in ra (chuỗi, danh sách dòng)
    nguon, cay                 mã nguồn bài làm và cây cú pháp (ast)
"""
import ast
import io
import json
import os
import re
import shutil
import sys
import traceback

TEN_FILE = "bai_lam.py"
THU_MUC = "/home/pyodide/bai"


class ChuaDat(Exception):
    """Ca thử không đạt, kèm lời giải thích cho người học."""


class _Man(io.TextIOBase):
    """Thu lại những gì chương trình in ra, có giới hạn để không treo trình duyệt."""

    def __init__(self, toi_da=20000):
        self.phan, self.dai, self.toi_da = [], 0, toi_da

    def write(self, s):
        s = str(s)
        if self.dai < self.toi_da:
            self.phan.append(s[: self.toi_da - self.dai])
        self.dai += len(s)
        return len(s)

    def text(self):
        t = "".join(self.phan)
        return t + ("\n… (in quá nhiều nên đã cắt bớt)" if self.dai > self.toi_da else "")


def _dong_loi(e):
    if isinstance(e, SyntaxError) and e.filename == TEN_FILE:
        return e.lineno
    dong = None
    for fr in traceback.extract_tb(e.__traceback__):
        if fr.filename == TEN_FILE:
            dong = fr.lineno
    return dong


def _ten_trong_nhay(m):
    k = re.search(r"'([^']*)'", m)
    return k.group(1) if k else ""


def giai_thich(e):
    """Đổi lỗi Python thành lời khuyên tiếng Việt cho người mới."""
    m, dong = str(e), _dong_loi(e)
    o = f"Dòng {dong}: " if dong else ""
    if isinstance(e, IndentationError):
        if "expected an indented block" in m:
            return o + "dòng này phải thụt vào 4 dấu cách, vì nó nằm bên trong khối ngay phía trên (sau dấu hai chấm)."
        if "unexpected indent" in m:
            return o + "dòng này thụt vào mà không thuộc khối nào. Xóa bớt dấu cách ở đầu dòng."
        return o + "các dòng trong cùng một khối phải thụt vào bằng nhau. Đếm lại dấu cách đầu dòng."
    if isinstance(e, SyntaxError):
        if "was never closed" in m:
            return o + f"bạn mở ngoặc {_ten_trong_nhay(m)} nhưng chưa đóng."
        if "expected ':'" in m:
            return o + "thiếu dấu hai chấm (:) ở cuối dòng def, if, else, for hoặc while."
        if "unterminated string" in m or "unterminated f-string" in m or "unterminated triple" in m:
            return o + "chuỗi chữ chưa có dấu nháy đóng."
        if "invalid character" in m:
            return o + f"có ký tự lạ {_ten_trong_nhay(m)}. Thường do dán từ Word hoặc bàn phím điện thoại tự đổi nháy thẳng thành nháy cong."
        if "Maybe you meant '=='" in m or "cannot assign" in m:
            return o + "một dấu = là gán giá trị. Muốn so sánh bằng nhau, dùng hai dấu ==."
        if "unmatched" in m:
            return o + "có một dấu ngoặc đóng thừa."
        if "outside function" in m:
            return o + "lệnh return phải nằm trong hàm. Kiểm tra lại phần thụt đầu dòng."
        return o + "Python không đọc được dòng này. Xem lại dấu phẩy, dấu ngoặc, dấu nháy và chính tả của từ khóa. Đôi khi lỗi thật nằm ở cuối dòng ngay phía trên."
    if isinstance(e, UnboundLocalError):
        return o + f"biến {_ten_trong_nhay(m)} được dùng trong hàm trước khi có giá trị. Tạo nó ở đầu hàm, ví dụ {_ten_trong_nhay(m)} = 0."
    if isinstance(e, NameError):
        return o + f"Python không biết {_ten_trong_nhay(m)} là gì. Có thể bạn gõ sai tên, quên nháy quanh chữ, hoặc dùng biến trước khi tạo ra nó."
    if isinstance(e, ModuleNotFoundError):
        return o + f"chưa có thư viện {_ten_trong_nhay(m)} trong môi trường này."
    if isinstance(e, EOFError) or "input" in m and isinstance(e, OSError):
        return o + "khung chạy này không có bàn phím nhập, nên không dùng input(). Hãy gán giá trị thẳng vào biến."
    if isinstance(e, ZeroDivisionError):
        return o + "chia cho 0. Kiểm tra mẫu số trước khi chia, ví dụ khi danh sách rỗng."
    if isinstance(e, KeyError):
        return o + f"từ điển không có khóa {m}. In các khóa ra để xem, hoặc dùng .get() khi khóa có thể thiếu."
    if isinstance(e, IndexError):
        return o + "bạn lấy vị trí vượt quá độ dài danh sách. Nhớ rằng vị trí đếm từ 0, phần tử cuối là [-1]."
    if isinstance(e, AttributeError):
        if "NoneType" in m:
            return o + "một giá trị đang là None. Thường do hàm trước đó quên return, hoặc không tìm thấy kết quả."
        return o + f"kiểu dữ liệu này không có {_ten_trong_nhay(m.split('attribute')[-1])}. In type(...) ra để xem bạn đang cầm thứ gì."
    if isinstance(e, TypeError):
        if "NoneType" in m:
            return o + "bạn đang dùng một giá trị None như số hoặc danh sách. Thường do hàm trước đó quên return."
        if "can only concatenate str" in m or "unsupported operand" in m and "str" in m:
            return o + "bạn đang cộng chữ với số. Đổi số thành chữ bằng str(...) hoặc dùng f\"...\"; đổi chữ thành số bằng int(...) hoặc float(...)."
        if "positional argument" in m or "required keyword" in m:
            return o + "số lượng giá trị truyền vào hàm không khớp với lúc khai báo def."
        if "not callable" in m:
            return o + "bạn đang gọi một thứ không phải hàm. Có thể bạn đặt tên biến trùng tên hàm có sẵn (sum, list, max...)."
        if "not iterable" in m or "not subscriptable" in m:
            return o + "giá trị này không phải danh sách hay từ điển nên không lặp hoặc lấy [...] được."
        return o + f"phép tính dùng sai kiểu dữ liệu ({m})."
    if isinstance(e, ValueError):
        if "invalid literal for int" in m or "could not convert string to float" in m:
            return o + f"chuỗi {m.split(':')[-1].strip()} không đổi thành số được. Bỏ dấu chấm ngăn nghìn, chữ và khoảng trắng trước khi đổi."
        if "unpack" in m:
            return o + "số biến bên trái dấu = không khớp số phần tử bên phải."
        return o + f"giá trị không hợp lệ ({m})."
    if isinstance(e, RecursionError):
        return o + "hàm tự gọi lại chính nó mãi không dừng."
    if isinstance(e, FileNotFoundError):
        return o + f"không có file {_ten_trong_nhay(m.split(']')[-1])}. Kiểm tra lại tên file trong đề."
    if isinstance(e, AssertionError):
        return o + (m or "một phép kiểm tra assert trong code không đúng.")
    return o + f"{type(e).__name__}: {m}"


def _loi(e):
    return {
        "loai": type(e).__name__,
        "dong": _dong_loi(e),
        "goc": f"{type(e).__name__}: {e}",
        "vi": giai_thich(e),
    }


def _gon(x, n=160):
    s = repr(x)
    return s if len(s) <= n else s[: n - 1] + "…"


def _xoa_bai():
    """Quay về thư mục trống để lần chạy này không dính file của lần trước."""
    os.makedirs(THU_MUC, exist_ok=True)
    os.chdir(THU_MUC)
    for f in os.listdir("."):
        shutil.rmtree(f) if os.path.isdir(f) else os.remove(f)


def chay(viec_json):
    """Chạy bài làm rồi chấm. Nhận và trả JSON để không phải chuyển đối tượng qua lại."""
    viec = json.loads(viec_json)
    code, tests = viec["code"], viec.get("tests") or ""
    _xoa_bai()
    for ten, noi_dung in (viec.get("files") or {}).items():
        with open(ten, "w", encoding="utf-8") as f:
            f.write(noi_dung)

    man = _Man()
    cu_out, cu_err = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = man
    kq = {"loi": None, "ra": "", "ca": [], "chay_duoc": False}
    ns = {"__name__": "__main__", "__builtins__": __builtins__}
    try:
        if viec.get("setup"):
            exec(compile(viec["setup"], "chuan_bi.py", "exec"), {"__name__": "chuan_bi"})
        try:
            cay = ast.parse(code, TEN_FILE)
            exec(compile(code, TEN_FILE, "exec"), ns)
        except SystemExit:
            pass
        except BaseException as e:  # noqa: BLE001  (kể cả KeyboardInterrupt trong bài làm)
            kq["loi"] = _loi(e)
            return json.dumps(kq, ensure_ascii=False)
        kq["chay_duoc"] = True
        kq["ra"] = man.text()
        if tests:
            kq["ca"] = _cham(tests, ns, kq["ra"], code, cay)
        return json.dumps(kq, ensure_ascii=False)
    finally:
        kq["ra"] = kq["ra"] or man.text()
        sys.stdout, sys.stderr = cu_out, cu_err


def _cham(tests, ns, ra, nguon, cay):
    danh_sach = []

    def ca(ten):
        def bao(f):
            danh_sach.append((ten, f))
            return f
        return bao

    def hong(ly_do):
        raise ChuaDat(ly_do)

    def lay(ten, loai="hàm"):
        if ten not in ns:
            gan_giong = [k for k in ns if not k.startswith("__") and k.lower().replace("_", "") == ten.lower().replace("_", "")]
            them = f" Bạn đang có `{gan_giong[0]}`, đổi lại cho đúng tên." if gan_giong else ""
            hong(f"Chưa thấy {loai} `{ten}` trong bài làm. Tên phải viết đúng từng chữ như đề.{them}")
        return ns[ten]

    def gan(a, b, eps=1e-6):
        try:
            return abs(float(a) - float(b)) <= eps
        except (TypeError, ValueError):
            return False

    def thu(f, doi_so, mong, vi="", eps=None):
        ten = getattr(f, "__name__", "hàm")
        goi = f"{ten}({', '.join(_gon(x, 70) for x in doi_so)})"
        ket = f(*doi_so)
        dung = gan(ket, mong, eps) if eps is not None else (ket == mong and isinstance(ket, bool) == isinstance(mong, bool))
        if not dung:
            loi = f"`{goi}` phải trả về {_gon(mong)}, bài của bạn trả về {_gon(ket)}."
            if ket is None and mong is not None:
                loi += " Trả về None nghĩa là hàm chưa có return, hoặc bạn dùng print thay cho return."
            hong(loi + (" " + vi if vi else ""))
        return ket

    tns = {
        "ca": ca, "lay": lay, "thu": thu, "gan": gan, "hong": hong, "ns": ns,
        "ra": ra, "dong_ra": [d.strip() for d in ra.splitlines() if d.strip()],
        "nguon": nguon, "cay": cay, "ast": ast, "json": json, "re": re, "ChuaDat": ChuaDat,
    }
    exec(compile(tests, "cham.py", "exec"), tns)
    kq = []
    for ten, f in danh_sach:
        try:
            f()
            kq.append({"ten": ten, "ok": True, "vi": ""})
        except ChuaDat as e:
            kq.append({"ten": ten, "ok": False, "vi": str(e)})
        except AssertionError as e:
            kq.append({"ten": ten, "ok": False, "vi": str(e) or "Kết quả chưa đúng."})
        except BaseException as e:  # noqa: BLE001
            kq.append({"ten": ten, "ok": False, "vi": "Bài làm gặp lỗi khi chạy ca này. " + giai_thich(e)})
    return kq
