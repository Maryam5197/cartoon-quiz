type Props = {
  score: number;
  total: number;
  onRestart: () => void;
};

export default function Result({ score, total, onRestart }: Props) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md text-center w-96">
      <h1 className="text-2xl font-bold">🎉 Quiz Finished</h1>

      <p className="mt-4 text-lg">
        Score: {score} / {total}
      </p>

      <button
        onClick={onRestart}
        className="mt-6 bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
      >
        Restart Quiz
      </button>
    </div>
  );
}