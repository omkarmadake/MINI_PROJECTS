import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder
from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Embedding, Conv1D, GlobalMaxPooling1D, Dense, LSTM, Bidirectional
import json
import os

MAX_WORDS = 10000
MAX_LEN = 50
EMBED_DIM = 100

df = pd.read_csv("data/annotations.csv", header=None, names=["text", "type", "label"])

texts = df["text"].astype(str).tolist()
y_type = df["type"].tolist()
y_label = df["label"].tolist()

tokenizer = Tokenizer(num_words=MAX_WORDS, oov_token="<UNK>")
tokenizer.fit_on_texts(texts)
sequences = tokenizer.texts_to_sequences(texts)
X = pad_sequences(sequences, maxlen=MAX_LEN, padding="post")

os.makedirs("models", exist_ok=True)

with open("models/tokenizer.json", "w") as f:
    f.write(json.dumps(tokenizer.to_json()))

le_type = LabelEncoder()
y_type_enc = le_type.fit_transform(y_type)
np.save("models/classes_type.npy", le_type.classes_)

le_label = LabelEncoder()
y_label_enc = le_label.fit_transform(y_label)
np.save("models/classes_label.npy", le_label.classes_)

# CNN for line type
model_type = Sequential([
    Embedding(MAX_WORDS, EMBED_DIM, input_length=MAX_LEN),
    Conv1D(128, 5, activation="relu"),
    GlobalMaxPooling1D(),
    Dense(64, activation="relu"),
    Dense(len(le_type.classes_), activation="softmax")
])

model_type.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
model_type.fit(X, y_type_enc, epochs=5, batch_size=32)
model_type.save("models/line_type_cnn.h5")

# LSTM for line label
model_label = Sequential([
    Embedding(MAX_WORDS, EMBED_DIM, input_length=MAX_LEN),
    Bidirectional(LSTM(64)),
    Dense(64, activation="relu"),
    Dense(len(le_label.classes_), activation="softmax")
])

model_label.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
model_label.fit(X, y_label_enc, epochs=5, batch_size=32)
model_label.save("models/line_label_lstm.h5")
