function Contacts() {
  return (
    <main className="info-page">
      <section className="info-hero">
        <span className="hero-label">✦ ЗВОРОТНИЙ ЗВ'ЯЗОК ✦</span>

        <h1>Контакти</h1>

        <p>
          Маєте запитання або пропозиції?
          Ми завжди відкриті до спілкування!
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-card">
          <span>✉</span>
          <h3>Електронна пошта</h3>
          <p>library@example.com</p>
        </div>

        <div className="contact-card">
          <span>☎</span>
          <h3>Телефон</h3>
          <p>+380 00 000 00 00</p>
        </div>

        <div className="contact-card">
          <span>⌖</span>
          <h3>Адреса</h3>
          <p>Україна, м. Київ</p>
        </div>
      </section>
    </main>
  );
}

export default Contacts;
