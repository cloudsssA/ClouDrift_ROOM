"""Configure the local owner account. Run interactively, then restart ClouDrift."""
import getpass
import hashlib
import json
import os
import secrets
import sys
import tempfile
from pathlib import Path

if not sys.stdin.isatty():
    sys.exit('请直接在交互终端中运行。')
username = input('ClouDrift 登录账号：').strip()
if not username or ':' in username or len(username) > 100 or not username.isprintable():
    sys.exit('账号需为 1 至 100 个可显示字符，不能包含冒号。')
password = getpass.getpass('登录密码（至少 12 位，输入时不显示）：')
if not 12 <= len(password) <= 256 or password != getpass.getpass('再次输入密码：'):
    sys.exit('密码长度不符或两次输入不同。')
folder = Path(__file__).resolve().parents[1] / 'data'
folder.mkdir(exist_ok=True)
salt = secrets.token_bytes(16)
digest = hashlib.scrypt(password.encode(), salt=salt, n=16384, r=8, p=1, dklen=32)
with tempfile.NamedTemporaryFile(mode='w', dir=folder, delete=False) as tmp:
    json.dump(dict(username=username, salt=salt.hex(), hash=digest.hex()), tmp)
    tmp.flush()
    os.fsync(tmp.fileno())
os.replace(tmp.name, folder / '.site-account.json')
print('账号已保存。请重启 ClouDrift。')
