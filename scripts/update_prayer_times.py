#!/usr/bin/env python3
"""Fetch the current Dushanbe prayer timetable from the Tajikistan Islamic Centre."""
from html.parser import HTMLParser
from urllib.request import Request, urlopen
from datetime import datetime
from zoneinfo import ZoneInfo
import json
import re
from pathlib import Path

URL = "https://shuroiulamo.tj/tj/namaz"
OUT = Path("prayer-times.json")

class Rows(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rows = []
        self.row = None
        self.cell = None
    def handle_starttag(self, tag, attrs):
        if tag == "tr":
            self.row = []
        elif tag in ("td", "th") and self.row is not None:
            self.cell = []
    def handle_data(self, data):
        if self.cell is not None:
            self.cell.append(data)
    def handle_endtag(self, tag):
        if tag in ("td", "th") and self.cell is not None:
            self.row.append(" ".join("".join(self.cell).split()))
            self.cell = None
        elif tag == "tr" and self.row is not None:
            self.rows.append(self.row)
            self.row = None

def time_at(cell):
    match = re.search(r"(?<!\d)(\d{2}:\d{2})(?!\d)", cell or "")
    return match.group(1) if match else None

def parse(html):
    parser = Rows()
    parser.feed(html)
    output = []
    for cells in parser.rows:
        date_index = next((i for i, value in enumerate(cells) if re.fullmatch(r"\d{2}\.\d{2}\.\d{4}", value)), None)
        if date_index is None:
            continue
        def cell(offset):
            pos = date_index + offset
            return cells[pos] if pos < len(cells) else ""
        fajr_cell = cell(2)
        sunrise_match = re.search(r"\d{2}:\d{2}\s*-\s*(\d{2}:\d{2})", fajr_cell)
        date_text = cells[date_index]
        item = {
            "date": f"{date_text[6:10]}-{date_text[3:5]}-{date_text[0:2]}",
            "fajr": time_at(fajr_cell),
            "sunrise": sunrise_match.group(1) if sunrise_match else None,
            "dhuhr": time_at(cell(3)),
            "asr": time_at(cell(4)),
            "maghrib": time_at(cell(6)),
            "isha": time_at(cell(7)),
        }
        if all(item[key] for key in ("fajr", "dhuhr", "asr", "maghrib", "isha")):
            output.append(item)
    if len(output) < 20:
        raise RuntimeError(f"Only {len(output)} valid prayer days parsed; refusing to overwrite cache.")
    now = datetime.now(ZoneInfo("Asia/Dushanbe"))
    if not any(row["date"].startswith(now.strftime("%Y-%m")) for row in output):
        raise RuntimeError("Official page does not contain the current Dushanbe month.")
    return output

def main():
    request = Request(URL, headers={"User-Agent": "RahiQuronPrayerScheduleBot/1.0", "Accept": "text/html"})
    with urlopen(request, timeout=30) as response:
        html = response.read().decode("utf-8", errors="replace")
    data = parse(html)
    payload = {"city": "Душанбе", "timezone": "Asia/Dushanbe", "source": URL, "data": data}
    encoded = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    old = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
    if old != encoded:
        OUT.write_text(encoded, encoding="utf-8")
        print(f"Updated official timetable: {len(data)} days")
    else:
        print(f"Official timetable unchanged: {len(data)} days")

if __name__ == "__main__":
    main()
