import { X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface EditQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEdit: (id: string, quiz: EditQuizQuestion) => void;
  existingWords: string[];
  quizToEdit: QuizToEdit | null;
}

export interface EditQuizQuestion {
  word: string;
  difficulty: 'easy' | 'medium' | 'hard';
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
}

export interface QuizToEdit extends EditQuizQuestion {
  id: string;
}

export const EditQuizModal = ({ isOpen, onClose, onEdit, existingWords, quizToEdit }: EditQuizModalProps) => {
  const [formData, setFormData] = useState<EditQuizQuestion>({
    word: '',
    difficulty: 'easy',
    options: {
      A: '',
      B: '',
      C: '',
      D: ''
    },
    correctAnswer: 'A'
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load quiz data when modal opens
  useEffect(() => {
    if (quizToEdit) {
      setFormData({
        word: quizToEdit.word,
        difficulty: quizToEdit.difficulty,
        options: quizToEdit.options,
        correctAnswer: quizToEdit.correctAnswer
      });
      setErrors({});
    }
  }, [quizToEdit]);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.word.trim()) {
      newErrors.word = 'Word is required';
    } else if (
      existingWords.some(w => 
        w.toLowerCase() === formData.word.trim().toLowerCase() && 
        w.toLowerCase() !== quizToEdit?.word.toLowerCase()
      )
    ) {
      newErrors.word = 'This word already exists in the database';
    }

    if (!formData.options.A.trim()) {
      newErrors.optionA = 'Option A is required';
    }
    if (!formData.options.B.trim()) {
      newErrors.optionB = 'Option B is required';
    }
    if (!formData.options.C.trim()) {
      newErrors.optionC = 'Option C is required';
    }
    if (!formData.options.D.trim()) {
      newErrors.optionD = 'Option D is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm() && quizToEdit) {
      setIsSubmitting(true);
      try {
        await onEdit(quizToEdit.id, formData);
        setErrors({});
      } catch (error) {
        // Error is already handled in parent component
        // Keep modal open so user can fix the issue
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleOptionChange = (option: 'A' | 'B' | 'C' | 'D', value: string) => {
    setFormData({
      ...formData,
      options: {
        ...formData.options,
        [option]: value
      }
    });
  };

  if (!isOpen || !quizToEdit) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative z-[70] pointer-events-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Edit Quiz Question</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Word Input */}
          <div>
            <label htmlFor="word" className="block text-sm font-semibold text-gray-700 mb-2">
              Vocabulary Word *
            </label>
            <input
              type="text"
              id="word"
              value={formData.word}
              onChange={(e) => setFormData({ ...formData, word: e.target.value })}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.word ? 'border-red-500' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              placeholder="Enter vocabulary word"
            />
            {errors.word && <p className="mt-1 text-sm text-red-600">{errors.word}</p>}
          </div>

          {/* Difficulty Select */}
          <div>
            <label htmlFor="difficulty" className="block text-sm font-semibold text-gray-700 mb-2">
              Difficulty Level *
            </label>
            <select
              id="difficulty"
              value={formData.difficulty}
              onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as 'easy' | 'medium' | 'hard' })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          {/* Answer Options */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-700">Answer Options *</h3>
            
            {/* Option A */}
            <div>
              <label htmlFor="optionA" className="block text-sm font-medium text-gray-700 mb-1">
                Option A
              </label>
              <input
                type="text"
                id="optionA"
                value={formData.options.A}
                onChange={(e) => handleOptionChange('A', e.target.value)}
                className={`w-full px-4 py-2 rounded-lg border ${
                  errors.optionA ? 'border-red-500' : 'border-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                placeholder="Enter meaning/definition for option A"
              />
              {errors.optionA && <p className="mt-1 text-sm text-red-600">{errors.optionA}</p>}
            </div>

            <div>
              <label htmlFor="optionB" className="block text-sm font-medium text-gray-700 mb-1">
                Option B
              </label>
              <input
                type="text"
                id="optionB"
                value={formData.options.B}
                onChange={(e) => handleOptionChange('B', e.target.value)}
                className={`w-full px-4 py-2 rounded-lg border ${
                  errors.optionB ? 'border-red-500' : 'border-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                placeholder="Enter meaning/definition for option B"
              />
              {errors.optionB && <p className="mt-1 text-sm text-red-600">{errors.optionB}</p>}
            </div>

            <div>
              <label htmlFor="optionC" className="block text-sm font-medium text-gray-700 mb-1">
                Option C
              </label>
              <input
                type="text"
                id="optionC"
                value={formData.options.C}
                onChange={(e) => handleOptionChange('C', e.target.value)}
                className={`w-full px-4 py-2 rounded-lg border ${
                  errors.optionC ? 'border-red-500' : 'border-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                placeholder="Enter meaning/definition for option C"
              />
              {errors.optionC && <p className="mt-1 text-sm text-red-600">{errors.optionC}</p>}
            </div>

            <div>
              <label htmlFor="optionD" className="block text-sm font-medium text-gray-700 mb-1">
                Option D
              </label>
              <input
                type="text"
                id="optionD"
                value={formData.options.D}
                onChange={(e) => handleOptionChange('D', e.target.value)}
                className={`w-full px-4 py-2 rounded-lg border ${
                  errors.optionD ? 'border-red-500' : 'border-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                placeholder="Enter meaning/definition for option D"
              />
              {errors.optionD && <p className="mt-1 text-sm text-red-600">{errors.optionD}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="correctAnswer" className="block text-sm font-semibold text-gray-700 mb-2">
              Correct Answer *
            </label>
            <select
              id="correctAnswer"
              value={formData.correctAnswer}
              onChange={(e) => setFormData({ ...formData, correctAnswer: e.target.value as 'A' | 'B' | 'C' | 'D' })}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="A">A - {formData.options.A || '(empty)'}</option>
              <option value="B">B - {formData.options.B || '(empty)'}</option>
              <option value="C">C - {formData.options.C || '(empty)'}</option>
              <option value="D">D - {formData.options.D || '(empty)'}</option>
            </select>
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Updating...' : 'Update Quiz Question'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
