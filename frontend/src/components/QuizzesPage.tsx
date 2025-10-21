import { Search, Plus, ChevronLeft, ChevronRight, Edit2, Trash2, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { AddQuizModal } from './AddQuizModal';
import type { NewQuizQuestion } from './AddQuizModal';
import { EditQuizModal } from './EditQuizModal';
import type { QuizToEdit, EditQuizQuestion } from './EditQuizModal';
import { quizAPI } from '../utils/apiClient';

interface QuizQuestion {
  _id: string;
  word: string;
  difficulty: 'easy' | 'medium' | 'hard';
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  createdAt: string;
  isActive: boolean;
}

export const QuizzesPage = () => {
  const [quizzes, setQuizzes] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [alphabetFilter, setAlphabetFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [quizToEdit, setQuizToEdit] = useState<QuizToEdit | null>(null);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchQuestions();
  }, [difficultyFilter]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      setError(null);
      const response: any = await quizAPI.getAllQuestions(difficultyFilter);
      setQuizzes(response.questions || []);
    } catch (err: any) {
      console.error('Failed to fetch questions:', err);
      setError('Failed to load questions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric'
      });
    } catch (error) {
      return 'N/A';
    }
  };

  const handleAddQuiz = async (newQuiz: NewQuizQuestion) => {
    try {
      await quizAPI.createQuestion(newQuiz);
      
      setDifficultyFilter('all');
      setCurrentPage(1);
      
      const response: any = await quizAPI.getAllQuestions('all');
      setQuizzes(response.questions || []);
      setIsAddModalOpen(false);
      alert('✅ Question added successfully!');
    } catch (err: any) {
      console.error('Failed to create question:', err);
      const errorMessage = err.message || 'Failed to add question. Please try again.';
      alert('❌ ' + errorMessage);
      throw err; 
    }
  };

  const handleEditClick = (id: string) => {
    const quiz = quizzes.find(q => q._id === id);
    if (quiz) {
      setQuizToEdit({
        id: quiz._id,
        word: quiz.word,
        difficulty: quiz.difficulty,
        options: quiz.options,
        correctAnswer: quiz.correctAnswer
      });
      setIsEditModalOpen(true);
    }
  };

  const handleEditQuiz = async (id: string, updatedQuiz: EditQuizQuestion) => {
    try {
      await quizAPI.updateQuestion(id, updatedQuiz);
      await fetchQuestions();
      setIsEditModalOpen(false);
      setQuizToEdit(null);
      alert('✅ Question updated successfully!');
    } catch (err: any) {
      console.error('Failed to update question:', err);
      const errorMessage = err.message || 'Failed to update question. Please try again.';
      alert('❌ ' + errorMessage);
      throw err; 
    }
  };

  const handleDelete = async (id: string) => {
    const quiz = quizzes.find(q => q._id === id);
    const wordToDelete = quiz?.word || 'this question';
    
    if (window.confirm(`Are you sure you want to delete "${wordToDelete}"?\n\nThis action cannot be undone.`)) {
      try {
        await quizAPI.deleteQuestion(id);
        await fetchQuestions();
        alert('✅ Question deleted successfully!');
      } catch (err: any) {
        const errorMessage = err.message || 'Failed to delete question. Please try again.';
        alert('❌ ' + errorMessage);
      }
    }
  };

  const filteredQuizzes = quizzes.filter(quiz => {
    const matchesSearch = quiz.word.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = difficultyFilter === 'all' || quiz.difficulty === difficultyFilter;
    const matchesAlphabet = alphabetFilter === 'all' || quiz.word.toLowerCase().startsWith(alphabetFilter.toLowerCase());
    return matchesSearch && matchesDifficulty && matchesAlphabet;
  });

  const totalPages = Math.ceil(filteredQuizzes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedQuizzes = filteredQuizzes.slice(startIndex, startIndex + itemsPerPage);

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex justify-between items-center gap-4">
          <div className="flex-1 relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search words..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-colors"
          >
            <Plus size={20} />
            Add Quiz
          </button>
        </div>

        <AddQuizModal 
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddQuiz}
          existingWords={quizzes.map(q => q.word)}
        />

        <EditQuizModal 
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setQuizToEdit(null);
          }}
          onEdit={handleEditQuiz}
          existingWords={quizzes.map(q => q.word)}
          quizToEdit={quizToEdit}
        />

        <div className="mb-6 bg-white rounded-lg shadow-md p-4">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Difficulty</h3>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => {
                  setDifficultyFilter('all');
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  difficultyFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All
              </button>
              <button
                onClick={() => {
                  setDifficultyFilter('easy');
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  difficultyFilter === 'easy' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Easy
              </button>
              <button
                onClick={() => {
                  setDifficultyFilter('medium');
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  difficultyFilter === 'medium' ? 'bg-yellow-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Medium
              </button>
              <button
                onClick={() => {
                  setDifficultyFilter('hard');
                  setCurrentPage(1);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  difficultyFilter === 'hard' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Hard
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Filter by Letter</h3>
            <div className="flex gap-1 flex-wrap">
              <button
                onClick={() => {
                  setAlphabetFilter('all');
                  setCurrentPage(1);
                }}
                className={`px-2 py-1 rounded text-sm font-medium transition-colors ${
                  alphabetFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All
              </button>
              {alphabet.map((letter) => (
                <button
                  key={letter}
                  onClick={() => {
                    setAlphabetFilter(letter);
                    setCurrentPage(1);
                  }}
                  className={`px-2 py-1 rounded text-sm font-medium transition-colors ${
                    alphabetFilter === letter ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
            <p className="font-medium">Error loading questions:</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-indigo-600" size={48} />
            <p className="ml-4 text-lg text-gray-600">Loading questions...</p>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">#</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Word</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Difficulty</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Answer Options</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Created At</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedQuizzes.length > 0 ? (
                paginatedQuizzes.map((quiz, index) => (
                  <tr key={quiz._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-900">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                    <td className="px-6 py-4 font-bold text-gray-900">
                      {quiz.word}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(quiz.difficulty)}`}>
                        {quiz.difficulty.charAt(0).toUpperCase() + quiz.difficulty.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      <div className="space-y-1">
                        <div className="flex items-start gap-2">
                          <span className={`font-semibold ${quiz.correctAnswer === 'A' ? 'text-green-600' : 'text-gray-600'}`}>A:</span>
                          <span className={quiz.correctAnswer === 'A' ? 'text-green-600 font-medium' : ''}>{quiz.options.A}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className={`font-semibold ${quiz.correctAnswer === 'B' ? 'text-green-600' : 'text-gray-600'}`}>B:</span>
                          <span className={quiz.correctAnswer === 'B' ? 'text-green-600 font-medium' : ''}>{quiz.options.B}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className={`font-semibold ${quiz.correctAnswer === 'C' ? 'text-green-600' : 'text-gray-600'}`}>C:</span>
                          <span className={quiz.correctAnswer === 'C' ? 'text-green-600 font-medium' : ''}>{quiz.options.C}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className={`font-semibold ${quiz.correctAnswer === 'D' ? 'text-green-600' : 'text-gray-600'}`}>D:</span>
                          <span className={quiz.correctAnswer === 'D' ? 'text-green-600 font-medium' : ''}>{quiz.options.D}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900 text-sm">{formatDate(quiz.createdAt)}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditClick(quiz._id)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(quiz._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    No vocabulary words found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="mt-6 flex justify-center items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-white shadow hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-white shadow hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
          </>
        )}
      </div>
    </div>
  );
};
