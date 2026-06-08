function Appli() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white w-[350px] p-6 rounded-xl shadow-lg">
        <h1 className="text-xl font-bold mb-4">لیست کارها</h1>

        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>تمرین React</li>
          <li>یادگیری Tailwind</li>
          <li>ساخت پروژه</li>
        </ul>
      </div>
    </div>
  );
}

export default Appli;
