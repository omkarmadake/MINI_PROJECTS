from rule_based.resume_parser import ResumeParser

parser = ResumeParser("data/raw_resumes/sample.pdf")
result = parser.parse()
print(result)
