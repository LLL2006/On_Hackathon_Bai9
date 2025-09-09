import { useEffect, useState } from "react";
import Header from "./Header";
import AddForm from "./AddForm";
import VocabularyTable from "./VocabularyTable";
import Pagination from "./Pagination";
import DeleteModal from "./DeleteModal";

interface Word {
  id: number;
  english: string;
  vietnamese: string;
}

export default function VocabularyApp() {
  const [words, setWords] = useState<Word[]>([]);
  const [englishInput, setEnglishInput] = useState("");
  const [vietnameseInput, setVietnameseInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [errors, setErrors] = useState({ english: "", vietnamese: "" });
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const wordsPerPage = 4;

  useEffect(() => {
    const stored = localStorage.getItem("words");
    if (stored) setWords(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("words", JSON.stringify(words));
  }, [words]);

  const validate = () => {
    let isValid = true;
    const newErrors = { english: "", vietnamese: "" };

    if (!englishInput.trim()) {
      newErrors.english = "Vui lòng nhập từ tiếng Anh";
      isValid = false;
    }
    if (!vietnameseInput.trim()) {
      newErrors.vietnamese = "Vui lòng nhập nghĩa tiếng Việt";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleAddOrUpdate = () => {
    if (!validate()) return;

    if (editingId) {
      setWords(words.map((w) =>
        w.id === editingId ? { ...w, english: englishInput, vietnamese: vietnameseInput } : w
      ));
      setEditingId(null);
    } else {
      const newWord: Word = {
        id: Date.now(),
        english: englishInput,
        vietnamese: vietnameseInput
      };
      setWords([...words, newWord]);
    }

    setEnglishInput("");
    setVietnameseInput("");
  };

  const handleEdit = (word: Word) => {
    setEditingId(word.id);
    setEnglishInput(word.english);
    setVietnameseInput(word.vietnamese);
  };

  const handleDelete = () => {
    if (deleteId) {
      setWords(words.filter((w) => w.id !== deleteId));
      setDeleteId(null);
    }
  };

  const totalPages = Math.ceil(words.length / wordsPerPage);
  const currentWords = words.slice((currentPage - 1) * wordsPerPage, currentPage * wordsPerPage);

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <Header />
      <AddForm
        englishInput={englishInput}
        vietnameseInput={vietnameseInput}
        editingId={editingId}
        errors={errors}
        onEnglishChange={setEnglishInput}
        onVietnameseChange={setVietnameseInput}
        onSubmit={handleAddOrUpdate}
        onCancel={() => {
          setEditingId(null);
          setEnglishInput("");
          setVietnameseInput("");
        }}
      />
      <VocabularyTable words={currentWords} onEdit={handleEdit} onDelete={setDeleteId} />
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      <DeleteModal show={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} />
    </div>
  );
}
