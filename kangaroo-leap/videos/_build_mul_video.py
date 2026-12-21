# Build a Chinese narrated lesson video: long multiplication by a two-digit number.
import os
import subprocess
import wave
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
WORK = ROOT / "_mul_build"
WORK.mkdir(exist_ok=True)
OUT = ROOT / "乘法-乘以两位数-中文.mp4"
FFMPEG = r"C:\Users\82054\AppData\Roaming\Python\Python311\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v7.1.exe"

W, H = 1280, 720
FPS = 24

FONT = r"C:\Windows\Fonts\msyh.ttc"
FONT_B = r"C:\Windows\Fonts\msyhbd.ttc"

def font(size, bold=False):
    return ImageFont.truetype(FONT_B if bold else FONT, size)

INK = (31, 43, 58)
MUTED = (93, 107, 124)
ROO = (200, 116, 44)
GUM = (47, 143, 107)
BLUE = (31, 111, 154)
BROWN = (138, 77, 22)
BERRY = (200, 67, 90)
SKY = (230, 243, 251)
PAPER = (255, 254, 246)
HILITE = (255, 224, 138)

# Each scene: narration, subtitle, drawing state
SCENES = [
    dict(
        say="今天我们学习笔算乘法：乘以两位数。我们来算一百二十四乘以二十六。",
        sub="今天学习笔算乘法：乘以两位数。算 124 × 26。",
        title="笔算乘法：乘以两位数",
        note="例题：124 × 26",
    ),
    dict(
        say="先列竖式。上下两个数的个位要对齐。二十六等于二十加六，所以我们分成两次来乘。",
        sub="列竖式，个位对齐。26 = 20 + 6，分成两次来乘。",
        show_problem=True,
        note="26 = 20 + 6",
    ),
    dict(
        say="第一步，用二十六的个位六，去乘一百二十四。从个位开始。四乘六等于二十四，写四，向十位进二。",
        sub="第一步：用个位 6 乘 124。4 × 6 = 24，写 4，进 2。",
        show_problem=True,
        row1="  4",
        carries={3: 2},
        hot_top=[4],
        hot_bot=[4],
        note="4 × 6 = 24\n写 4，进 2",
        step="第一步：乘个位 6",
    ),
    dict(
        say="十位上，二乘六等于十二，加上进位二，等于十四。写四，向百位进一。",
        sub="2 × 6 = 12，加上进位 2，等于 14。写 4，进 1。",
        show_problem=True,
        row1=" 44",
        carries={2: 1},
        hot_top=[3],
        hot_bot=[4],
        note="2 × 6 + 2 = 14\n写 4，进 1",
        step="第一步：乘个位 6",
    ),
    dict(
        say="百位上，一乘六等于六，加上进位一，等于七。写七。所以，一百二十四乘六等于七百四十四。",
        sub="1 × 6 + 1 = 7，写 7。124 × 6 = 744。",
        show_problem=True,
        row1="744",
        hot_top=[2],
        hot_bot=[4],
        note="1 × 6 + 1 = 7\n124 × 6 = 744",
        step="第一步：乘个位 6",
    ),
    dict(
        say="第二步，用二十六的十位二，去乘一百二十四。十位上的二表示二十，所以第二行的个位要先写一个零，占住个位。",
        sub="第二步：用十位 2 乘。十位的 2 表示 20，第二行个位先写 0。",
        show_problem=True,
        row1="744",
        row2="   0",
        hot_bot=[3],
        zero_mark=True,
        note="十位 2 表示 20\n个位先写 0",
        step="第二步：乘十位 2",
    ),
    dict(
        say="接着算一百二十四乘二。四乘二等于八，写八。二乘二等于四，写四。一乘二等于二，写二。",
        sub="124 × 2：4 × 2 = 8，2 × 2 = 4，1 × 2 = 2。",
        show_problem=True,
        row1="744",
        row2="2480",
        hot_bot=[3],
        note="4 × 2 = 8\n2 × 2 = 4\n1 × 2 = 2",
        step="第二步：乘十位 2",
    ),
    dict(
        say="加上个位的零，第二行就是二千四百八十。它等于一百二十四乘二十。",
        sub="第二行是 2480，也就是 124 × 20 = 2480。",
        show_problem=True,
        row1="744",
        row2="2480",
        zero_mark=True,
        note="124 × 20 = 2480",
        step="第二步：乘十位 2",
    ),
    dict(
        say="第三步，把两行加起来。从个位开始。四加零等于四，写四。",
        sub="第三步：两行相加。个位：4 + 0 = 4，写 4。",
        show_problem=True,
        row1="744",
        row2="2480",
        total="   4",
        hot_sum=[3],
        note="4 + 0 = 4\n写 4",
        step="第三步：两行相加",
    ),
    dict(
        say="十位，四加八等于十二。写二，向百位进一。",
        sub="十位：4 + 8 = 12，写 2，进 1。",
        show_problem=True,
        row1="744",
        row2="2480",
        total="  24",
        sum_carry={2: 1},
        hot_sum=[2],
        note="4 + 8 = 12\n写 2，进 1",
        step="第三步：两行相加",
    ),
    dict(
        say="百位，七加四，再加进位一，等于十二。写二，向千位进一。",
        sub="百位：7 + 4 + 1 = 12，写 2，进 1。",
        show_problem=True,
        row1="744",
        row2="2480",
        total=" 224",
        sum_carry={1: 1},
        hot_sum=[1],
        note="7 + 4 + 1 = 12\n写 2，进 1",
        step="第三步：两行相加",
    ),
    dict(
        say="千位，零加二，再加进位一，等于三。写三。",
        sub="千位：0 + 2 + 1 = 3，写 3。",
        show_problem=True,
        row1="744",
        row2="2480",
        total="3224",
        hot_sum=[0],
        note="0 + 2 + 1 = 3\n写 3",
        step="第三步：两行相加",
    ),
    dict(
        say="所以，一百二十四乘以二十六等于三千二百二十四。",
        sub="124 × 26 = 3224",
        show_problem=True,
        row1="744",
        row2="2480",
        total="3224",
        done=True,
        note="124 × 26 = 3224",
        step="算完了",
    ),
    dict(
        say="我们来检查一下。一百二十四乘二十等于二千四百八十，一百二十四乘六等于七百四十四。二千四百八十加七百四十四，等于三千二百二十四。",
        sub="检查：124 × 20 + 124 × 6 = 2480 + 744 = 3224。",
        show_problem=True,
        row1="744",
        row2="2480",
        total="3224",
        done=True,
        note="检查\n2480 + 744 = 3224",
        step="检查",
    ),
    dict(
        say="记住三步。第一，乘个位。第二，乘十位，个位先写零。第三，把两行相加。",
        sub="记住三步：① 乘个位　② 乘十位，个位先写 0　③ 两行相加",
        title="记住三步",
        summary=True,
    ),
]


def synth():
    ps = WORK / "tts.ps1"
    lines = [
        "Add-Type -AssemblyName System.Speech",
        "$s = New-Object System.Speech.Synthesis.SpeechSynthesizer",
        "$s.SelectVoice('Microsoft Huihui Desktop')",
        "$s.Rate = 1",
    ]
    for i, sc in enumerate(SCENES):
        wav = WORK / f"v{i:02d}.wav"
        text = sc["say"].replace("'", "''")
        lines.append(f"$s.SetOutputToWaveFile('{wav}')")
        lines.append(f"$s.Speak('{text}')")
    lines.append("$s.Dispose()")
    ps.write_text("\n".join(lines), encoding="utf-8-sig")
    subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(ps)], check=True)


def wav_duration(path):
    with wave.open(str(path), "rb") as w:
        return w.getnframes() / float(w.getframerate())


def text_center(draw, xy, text, fnt, fill):
    x, y = xy
    box = draw.textbbox((0, 0), text, font=fnt)
    draw.text((x - (box[2] - box[0]) / 2, y), text, font=fnt, fill=fill)


def draw_kangaroo(draw, x, y, s=1.0):
    def e(cx, cy, rx, ry, fill):
        draw.ellipse((x + (cx - rx) * s, y + (cy - ry) * s, x + (cx + rx) * s, y + (cy + ry) * s), fill=fill)
    e(30, 42, 13, 15, ROO)
    e(33, 46, 6, 8, (243, 201, 154))
    e(40, 22, 8.5, 8.5, ROO)
    e(36.5, 11, 2.6, 6.5, ROO)
    e(42.5, 10.5, 2.6, 6.5, (168, 93, 31))
    draw.polygon([(x + 46 * s, y + 19 * s), (x + 56 * s, y + 24 * s), (x + 47 * s, y + 28 * s)], fill=ROO)
    e(43, 20, 1.5, 1.5, INK)
    draw.rectangle((x + 20 * s, y + 53 * s, x + 46 * s, y + 63 * s), fill=(168, 93, 31))


# digit columns of the calculation, right aligned in 5 columns
COL_X = [250, 330, 410, 490, 570]
ROW_Y = {
    "top": 180,
    "bot": 255,
    "row1": 350,
    "row2": 420,
    "sum": 515,
}


def draw_digits(draw, text, y, color, hot=None, width=5):
    text = text.rjust(width)
    fnt = font(64, True)
    for i, ch in enumerate(text):
        if ch == " ":
            continue
        cx = COL_X[i]
        if hot and i in hot:
            draw.rounded_rectangle((cx - 32, y - 6, cx + 32, y + 76), radius=12, fill=HILITE)
        box = draw.textbbox((0, 0), ch, font=fnt)
        draw.text((cx - (box[2] - box[0]) / 2, y), ch, font=fnt, fill=color)


def draw_frame(sc):
    img = Image.new("RGB", (W, H), SKY)
    d = ImageDraw.Draw(img)

    d.rounded_rectangle((36, 28, W - 36, 112), radius=22, fill="white", outline=(207, 224, 236), width=3)
    draw_kangaroo(d, 58, 38, 0.95)
    d.text((130, 42), "袋鼠跃级", font=font(38, True), fill=ROO)
    d.text((330, 52), sc.get("step", "Year 5 · 长乘法"), font=font(28, True), fill=MUTED)

    if sc.get("summary"):
        d.rounded_rectangle((120, 160, 1160, 590), radius=28, fill=PAPER, outline=(228, 210, 176), width=4)
        items = [
            ("①", "乘个位", "先用 26 的个位 6，乘 124，得到 744。"),
            ("②", "乘十位", "再用十位 2 乘 124。第二行个位先写 0，得到 2480。"),
            ("③", "两行相加", "744 + 2480 = 3224。"),
        ]
        for i, (n, h, t) in enumerate(items):
            y = 195 + i * 125
            d.ellipse((165, y, 235, y + 70), fill=ROO)
            text_center(d, (200, y + 10), n, font(38, True), "white")
            d.text((270, y - 2), h, font=font(40, True), fill=INK)
            d.text((270, y + 52), t, font=font(30), fill=MUTED)
    elif sc.get("title") and not sc.get("show_problem"):
        d.rounded_rectangle((150, 180, 1130, 560), radius=28, fill=PAPER, outline=(228, 210, 176), width=4)
        text_center(d, (W / 2, 245), sc["title"], font(64, True), ROO)
        text_center(d, (W / 2, 370), sc.get("note", ""), font(72, True), INK)
    else:
        # board
        d.rounded_rectangle((70, 140, 760, 625), radius=24, fill=PAPER, outline=(228, 210, 176), width=4)
        for yy in range(175, 620, 36):
            d.line((90, yy, 740, yy), fill=(243, 230, 200), width=1)

        draw_digits(d, "124", ROW_Y["top"], INK, sc.get("hot_top"))
        draw_digits(d, "26", ROW_Y["bot"], INK, sc.get("hot_bot"))
        d.text((175, ROW_Y["bot"] + 4), "×", font=font(60, True), fill=ROO)
        d.line((190, 335, 620, 335), fill=INK, width=5)

        if sc.get("row1"):
            draw_digits(d, sc["row1"], ROW_Y["row1"], BROWN)
        if sc.get("row2"):
            draw_digits(d, sc["row2"], ROW_Y["row2"], BLUE)
            d.text((175, ROW_Y["row2"] + 4), "+", font=font(56, True), fill=ROO)
            if sc.get("zero_mark"):
                cx = COL_X[4]
                d.rounded_rectangle((cx - 34, ROW_Y["row2"] - 6, cx + 34, ROW_Y["row2"] + 78), radius=12, outline=BERRY, width=4)

        if sc.get("row1") or sc.get("row2"):
            d.line((190, 500, 620, 500), fill=INK, width=5)
        if sc.get("total"):
            draw_digits(d, sc["total"], ROW_Y["sum"], GUM, sc.get("hot_sum"))

        # carries above the top number: keys are column indexes as strings
        for key, val in (sc.get("carries") or {}).items():
            cx = COL_X[int(key)]
            text_center(d, (cx - 22, ROW_Y["top"] - 26), str(val), font(28, True), BERRY)
        for key, val in (sc.get("sum_carry") or {}).items():
            cx = COL_X[int(key)]
            text_center(d, (cx - 24, ROW_Y["sum"] - 4), str(val), font(26, True), BERRY)

        # explanation card
        d.rounded_rectangle((800, 170, 1220, 560), radius=24, fill="white", outline=(207, 224, 236), width=3)
        note = sc.get("note", "")
        lines = note.split("\n")
        y = 220 if len(lines) <= 2 else 205
        for line in lines:
            size = 48 if len(line) <= 14 else 36
            text_center(d, (1010, y), line, font(size, True), ROO if sc.get("done") else INK)
            y += 78

    # subtitle
    d.rounded_rectangle((60, 638, W - 60, 704), radius=18, fill=INK)
    text_center(d, (W / 2, 648), sc["sub"], font(30, True), "white")
    return img


def main():
    synth()
    durations = []
    for i in range(len(SCENES)):
        durations.append(wav_duration(WORK / f"v{i:02d}.wav") + 0.55)

    frames_dir = WORK / "frames"
    frames_dir.mkdir(exist_ok=True)
    for old in frames_dir.glob("*.png"):
        old.unlink()

    # one still per scene; ffmpeg concat with duration
    concat = []
    for i, sc in enumerate(SCENES):
        p = frames_dir / f"s{i:02d}.png"
        draw_frame(sc).save(p)
        concat.append(f"file '{p.as_posix()}'")
        concat.append(f"duration {durations[i]:.3f}")
    concat.append(f"file '{(frames_dir / f's{len(SCENES)-1:02d}.png').as_posix()}'")
    (WORK / "frames.txt").write_text("\n".join(concat), encoding="utf-8")

    # audio concat with silence gaps
    silence = WORK / "gap.wav"
    with wave.open(str(WORK / "v00.wav"), "rb") as w:
        params = w.getparams()
    with wave.open(str(silence), "wb") as w:
        w.setparams(params)
        w.writeframes(b"\x00" * int(params.framerate * 0.55) * params.sampwidth * params.nchannels)
    audio_list = []
    for i in range(len(SCENES)):
        audio_list.append(f"file '{(WORK / f'v{i:02d}.wav').as_posix()}'")
        audio_list.append(f"file '{silence.as_posix()}'")
    (WORK / "audio.txt").write_text("\n".join(audio_list), encoding="utf-8")

    voice = WORK / "voice.wav"
    subprocess.run([FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", str(WORK / "audio.txt"), "-c", "copy", str(voice)], check=True, capture_output=True)

    silent_video = WORK / "video.mp4"
    subprocess.run([
        FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", str(WORK / "frames.txt"),
        "-vf", f"fps={FPS},format=yuv420p",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", str(silent_video)
    ], check=True, capture_output=True)

    subprocess.run([
        FFMPEG, "-y", "-i", str(silent_video), "-i", str(voice),
        "-c:v", "copy", "-c:a", "aac", "-b:a", "160k",
        "-shortest", "-movflags", "+faststart", str(OUT)
    ], check=True, capture_output=True)
    print(OUT)
    print("duration", round(sum(durations), 1))


if __name__ == "__main__":
    main()
