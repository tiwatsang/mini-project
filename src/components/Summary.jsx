
export default function Summary({ data, onRestart }) {
    return (
      <div className="p-10">
  
        <h2 className="text-3xl font-bold text-green-600 mb-6">
          ส่งแบบสำรวจสำเร็จ!
        </h2>
  
        <div className="space-y-5 text-lg">
  
          <p>
            <span className="font-bold">ชื่อ:</span> {data.name}
          </p>
  
          <p>
            <span className="font-bold">อีเมล:</span> {data.email}
          </p>
  
          <p>
            <span className="font-bold">ภาพยนตร์ที่เลือก:</span> {data.movie}
          </p>
  
          <div>
            <p className="font-bold mb-2">
              ความคิดเห็น:
            </p>
  
            <p className="text-gray-600 whitespace-pre-wrap">
              {data.comment || "ไม่ได้แสดงความคิดเห็น"}
            </p>
          </div>
  
        </div>
  
        <button
          type="button"
          onClick={onRestart}
          className="mt-10 px-6 py-4 text-white font-bold rounded-xl bg-gradient-to-r from-purple-700 to-indigo-600 hover:opacity-90"
        >
          เริ่มทำแบบสำรวจใหม่
        </button>
  
      </div>
    );
  }
  