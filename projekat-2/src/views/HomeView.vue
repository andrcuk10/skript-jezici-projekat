<template>
  <div class="home">
    <!-- HERO -->
    <header class="hero">
      <div class="overlay"></div>
      <div class="hero-content">
        <h1 class="title">Temu sa Temua</h1>
        <p class="subtitle">
          Dobrodošli u mini online prodavnicu gde svaki proizvod ima svoju priču — i nasumičnu sliku
          sa Picsum Photos!
        </p>
        <div class="buttons">
          <button class="btn primary">Pogledaj proizvode</button>
          <RouterLink :to="{ name: 'products' }" class="btn primary">Pogledaj proizvode</RouterLink>
        </div>
      </div>
    </header>

    <!-- ABOUT -->
    <section class="about">
      <h2>O projektu</h2>
      <p>
        “Temu sa Temua” je projekat koji se razvija tokom semestra. Cilj je da prikažemo kako se
        može napraviti jednostavna online prodavnica sa autentifikacijom korisnika, pregledom
        proizvoda, i slikama generisanim pomoću
        <strong>Picsum Photos</strong> API-ja.
      </p>
    </section>

    <!-- FEATURES -->
    <section class="features">
      <div class="feature">
        <h3>🛍️ Jednostavna kupovina</h3>
        <p>Dodaj proizvode u korpu i završi kupovinu bez komplikacija.</p>
      </div>
      <div class="feature">
        <h3>🖼️ Nasumične slike</h3>
        <p>Svaki proizvod ima unikatnu sliku zahvaljujući Picsum Photos API-ju.</p>
      </div>
      <div class="feature">
        <h3>👤 Autentifikacija korisnika</h3>
        <p>Kreiraj nalog i pristupi dodatnim funkcionalnostima.</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// statički prikaz
</script>

<style scoped>
/* ---------- GLOBAL ---------- */
.home {
  font-family: 'Poppins', sans-serif;
  color: #102863;
  background-color: #ffffff;
  overflow-x: hidden;
}

/* ---------- HERO ---------- */
.hero {
  position: relative;
  width: 100%;
  height: 85vh;
  background: url('https://picsum.photos/1600/900?blur=3') center/cover no-repeat;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(16, 40, 99, 0.75);
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  padding: 1.5rem;
  color: #ffffff;
}

.title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.subtitle {
  font-size: 1.2rem;
  line-height: 1.7;
  margin-bottom: 2rem;
}

/* ---------- BUTTONS ---------- */
.buttons {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.btn {
  cursor: pointer;
  padding: 0.8rem 1.6rem;
  font-size: 1rem;
  border: none;
  border-radius: 6px;
  transition: 0.3s;
  font-weight: 500;
  text-decoration: none;
}

.btn.primary {
  background-color: #ff5757;
  color: #ffffff;
}

.btn.primary:hover {
  background-color: #e24a4a;
}

.btn.secondary {
  background-color: #ffffff;
  color: #102863;
  border: 2px solid #102863;
}

.btn.secondary:hover {
  background-color: #81ef59;
  color: #102863;
}

/* ---------- ABOUT ---------- */
.about {
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
  text-align: center;
}

.about h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.about p {
  font-size: 1.1rem;
  line-height: 1.7;
}

/* ---------- FEATURES ---------- */
.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
}

.feature {
  background-color: #f9f9ff;
  border-left: 5px solid #102863;
  border-radius: 8px;
  padding: 2rem;
  transition:
    transform 0.3s,
    border-color 0.3s;
}

.feature:hover {
  transform: translateY(-5px);
  border-color: #ff5757;
}

.feature h3 {
  font-size: 1.3rem;
  margin-bottom: 0.8rem;
}

.feature p {
  color: #333;
  line-height: 1.6;
}

/* ---------- RESPONSIVE DESIGN ---------- */
@media (max-width: 768px) {
  .title {
    font-size: 2.4rem;
  }

  .subtitle {
    font-size: 1rem;
  }

  .about {
    padding: 3rem 1rem;
  }

  .features {
    padding: 3rem 1rem;
    gap: 1.5rem;
  }

  .feature {
    padding: 1.5rem;
  }
}

@media (max-width: 480px) {
  .title {
    font-size: 2rem;
  }

  .subtitle {
    font-size: 0.95rem;
  }

  .btn {
    width: 100%;
  }
}
</style>
