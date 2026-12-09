import Image from "next/image";

const infos = [
  { icon: "👤", label: "ชื่อ", value: "นางสาวนิภาภัทร์ ธรรมศิริ" },
  { icon: "🪪", label: "รหัสนิสิต", value: "6721602474" },
  { icon: "✨", label: "ชื่อเล่น", value: "โฟกัส" },
  { icon: "🎂", label: "อายุ", value: "20 ปี" },
  {
    icon: "🎓",
    label: "สาขา",
    value: "เทคโนโลยีสารสนเทศ",
  },
  {
    icon: "💻",
    label: "ความสนใจ",
    value: "การพัฒนาเว็บไซต์, แอปพลิเคชัน",
  },
  {
    icon: "🛠️",
    label: "ทักษะ",
    value: "Flutter, Java, JavaScript, MySQL",
  },
  {
    icon: "🚀",
    label: "เป้าหมายในอนาคต",
    value: "อยากทำงานในสาย IT ให้ประสบความสำเร็จ เงินเดือน50,000",
  },
];

export default function Home() {
  return (
    <div className="page">
      <header className="header">
        <h1 className="title">เว็บแนะนำตัว</h1>
      </header>

      <main className="main">
        <section className="card">
          <div className="avatar-wrap">
            <Image
              src="/profile.jpg"
              alt="Profile Image"
              width={300}
              height={300}
              className="avatar"
            />
          </div>

          <div className="profile">

            <ul className="info-list">
              {infos.map((item) => (
                <li key={item.label} className="info-item">
                  <span className="info-icon">{item.icon}</span>
                  <div>
                    <p className="info-label">{item.label}</p>
                    <p className="info-value">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="footer">© 2026 นางสาวนิภาภัทร์ ธรรมศิริ</footer>
    </div>
  );
}