import BookForm from '@/components/books/BookForm';

export default function AddBookPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-2">Add a Book</h1>
      <p className="text-slate-400 mb-8 text-lg">Add a new book to your reading log.</p>
      <div className="glass-card rounded-2xl p-8 shadow-glass">
        <BookForm />
      </div>
    </div>
  );
}
