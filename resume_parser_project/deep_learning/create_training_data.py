import tkinter as tk
from tkinter import ttk
import csv

RESUME_LINES = [
    "OMKAR MADAKE",
    "AI Intern",
    "Worked on Deep Learning Projects",
    "B.Tech in AI",
    "Python, ML, DL, SQL"
]

LINE_TYPES = ["HEADER", "CONTENT"]
LINE_LABELS = [
    "NAME", "CONTACT", "LINK", "SUMMARY",
    "SKILL", "EDUCATION", "EXPERIENCE",
    "PROJECT", "ACHIEVEMENT", "OTHER"
]

class AnnotationApp:
    def __init__(self, root):
        self.root = root
        self.idx = 0

        self.line_var = tk.StringVar()
        tk.Label(root, textvariable=self.line_var, font=("Arial", 12)).pack(pady=10)

        self.type_var = tk.StringVar(value=LINE_TYPES[0])
        ttk.Combobox(root, textvariable=self.type_var, values=LINE_TYPES).pack(pady=5)

        self.label_var = tk.StringVar(value=LINE_LABELS[0])
        ttk.Combobox(root, textvariable=self.label_var, values=LINE_LABELS).pack(pady=5)

        tk.Button(root, text="Save & Next", command=self.save).pack(pady=10)

        self.csv = open("data/annotations.csv", "a", newline="")
        self.writer = csv.writer(self.csv)

        self.show()

    def show(self):
        if self.idx < len(RESUME_LINES):
            self.line_var.set(RESUME_LINES[self.idx])
        else:
            self.line_var.set("Done!")

    def save(self):
        if self.idx < len(RESUME_LINES):
            self.writer.writerow([RESUME_LINES[self.idx], self.type_var.get(), self.label_var.get()])
            self.idx += 1
            self.show()

root = tk.Tk()
AnnotationApp(root)
root.mainloop()
