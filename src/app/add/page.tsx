import BookForm from '@/components/books/BookForm';

export default function AddBookPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-800 mb-2">Add a Book</h1>
      <p className="text-slate-500 mb-8">Add a new book to your reading log.</p>
      <div className="bg-white rounded-2xl border border-slate-200 p-8">
        <BookForm />
      </div>
    </div>
  );
}
