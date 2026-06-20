import re
from pdfminer.high_level import extract_text
import docx

# Correct import
from rule_based.parser_rules import *

class ResumeParser:
    def __init__(self, file_path):
        self.file_path = file_path
        self.text = self._extract_text()
        self.lines = [line.strip() for line in self.text.splitlines() if line.strip()]

    def _extract_text(self):
        if self.file_path.endswith(".pdf"):
            return extract_text(self.file_path)
        elif self.file_path.endswith(".docx"):
            doc = docx.Document(self.file_path)
            return "\n".join(p.text for p in doc.paragraphs)
        return ""

    def get_email(self):
        m = re.search(EMAIL_PATTERN, self.text)
        return m.group(0) if m else None

    def get_phone(self):
        m = re.search(PHONE_PATTERN, self.text)
        return m.group(0) if m else None

    def get_name(self):
        for line in self.lines[:5]:
            if re.search(NAME_PATTERN, line):
                return line
        return None

    def parse(self):
        return {
            "name": self.get_name(),
            "email": self.get_email(),
            "phone": self.get_phone()
        }
