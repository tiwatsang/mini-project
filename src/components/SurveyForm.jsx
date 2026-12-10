
import TextField from "./TextField";
import MovieList from "./MovieList";

export default function SurveyForm({
  formData,
  errors,
  movies,
  onChange,
  onSubmit,
  onReset,
}) {
  return (
    <form onSubmit={onSubmit} noValidate>

      <div className="p-10">

        <TextField
          id="name"
          label="ชื่อ"
          type="text"
          name="name"
          value={formData.name}
          placeholder="กรุณากรอกชื่อของคุณ"
          error={errors.name}
          onChange={onChange}
          required
        />

        <TextField
          id="email"
          label="อีเมล"
          type="email"
          name="email"
          value={formData.email}
          placeholder="example@email.com"
          error={errors.email}
          onChange={onChange}
          required
        />

        <MovieList
          movies={movies}
          selectedMovie={formData.movie}
          onMovieChange={onChange}
          error={errors.movie}
        />

        <div className="mb-8">

          <label
            htmlFor="comment"
            className="block text-xl font-bold mb-4"
          >
            ความคิดเห็นเกี่ยวกับหนัง
          </label>

          <textarea
            id="comment"
            name="comment"
            value={formData.comment}
            onChange={onChange}
            placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
            className="w-full min-h-40 px-5 py-4 border border-gray-300 rounded-xl text-lg outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
          />

        </div>

      </div>

      <div className="flex justify-between items-center border-t border-gray-200 p-8">

        <button
          type="button"
          onClick={onReset}
          className="px-6 py-4 border border-gray-300 rounded-xl font-bold hover:bg-gray-100"
        >
          ↻ รีเซ็ต
        </button>

        <button
          type="submit"
          className="px-6 py-4 text-white font-bold rounded-xl bg-gradient-to-r from-purple-700 to-indigo-600 hover:opacity-90"
        >
          ➤ ส่งแบบสำรวจ
        </button>

      </div>

    </form>
  );
}
