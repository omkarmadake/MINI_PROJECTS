import re
import csv
from rule_based.resume_parser import ResumeParser

# ---------- AUTO RULES ----------
def detect_label(line):

    line_low = line.lower()

    # NAME
    if re.match(r"^[A-Z][A-Za-z\s]{2,}$", line) and len(line.split()) <= 3:
        return "NAME"

    # CONTACT
    if re.search(r"\d{10}", line) or "@" in line:
        return "CONTACT"

    # LINKS
    if "linkedin.com" in line_low or "github.com" in line_low:
        return "LINK"

    # SECTION TITLES
    section_titles = ["summary", "skills", "projects", "education", "experience"]
    for sec in section_titles:
        if sec in line_low and len(line.split()) <= 4:
            return "SECTION_TITLE"

    # SKILLS
    skills_keywords = [
        "python", "javascript", "react", "html", "css",
        "sql", "mongodb", "c++", "tensorflow", "opencv"
    ]
    if any(word in line_low for word in skills_keywords):
        return "SKILL"

    # EDUCATION
    if "b.tech" in line_low or "hsc" in line_low or "ssc" in line_low:
        return "EDUCATION"

    # EXPERIENCE
    if "intern" in line_low or "developer" in line_low:
        return "EXPERIENCE"

    # PROJECT LABEL
    if "project" in line_low or line.startswith("•") or line.startswith("●") or line.startswith("▪"):
        return "PROJECT"

    # SUMMARY
    if len(line.split()) > 5:  
        return "SUMMARY"

    return "OTHER"


def detect_type(line):
    # Single words or section headers = HEADER
    if len(line.split()) <= 3:
        return "HEADER"
    return "CONTENT"



# ---------- MAIN FUNCTION ----------
def auto_generate(resume_path, csv_path="data/annotations.csv"):

    parser = ResumeParser(resume_path)
    lines = parser.lines

    with open(csv_path, "a", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)

        for line in lines:
            line_type = detect_type(line)
            label = detect_label(line)
            writer.writerow([line, line_type, label])

    print("✅ Automatic annotation completed!")
    print("📄 Saved to:", csv_path)


if __name__ == "__main__":
    auto_generate("data/raw_resumes/sample.pdf")
