import numpy as np
import json
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.preprocessing.text import tokenizer_from_json
from rule_based.resume_parser import ResumeParser

MAX_LEN = 50

# Load tokenizer
with open("models/tokenizer.json", "r") as f:
    tokenizer = tokenizer_from_json(json.load(f))

type_classes = np.load("models/classes_type.npy", allow_pickle=True)
label_classes = np.load("models/classes_label.npy", allow_pickle=True)

type_model = load_model("models/line_type_cnn.h5")
label_model = load_model("models/line_label_lstm.h5")

def classify_resume(file_path):
    parser = ResumeParser(file_path)
    lines = parser.lines

    seq = tokenizer.texts_to_sequences(lines)
    X = pad_sequences(seq, maxlen=MAX_LEN, padding="post")

    type_pred = type_model.predict(X)
    label_pred = label_model.predict(X)

    type_labels = type_classes[type_pred.argmax(axis=1)]
    label_labels = label_classes[label_pred.argmax(axis=1)]

    result = []
    for line, t, lab in zip(lines, type_labels, label_labels):
        result.append({"line": line, "type": t, "label": lab})

    return result

if __name__ == "__main__":
    output = classify_resume("data/raw_resumes/sample.pdf")
    print(json.dumps(output, indent=4))
