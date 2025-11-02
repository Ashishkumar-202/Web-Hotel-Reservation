import React from 'react'
import Footer from "../Footer";


function Food() {
  return (
    <section className="food-page">
      {/* ===== Hero Section ===== */}
      <div className="food-hero">
        <h1>Delicious Dining Experience</h1>
        <p>Fresh, flavorful, and made with love — enjoy every bite at our guest house restaurant.</p>
      </div>

      {/* ===== About Food Service ===== */}
      <div className="food-about">
        <h2>About Our Food Service</h2>
        <p>
          Our kitchen offers a wide variety of cuisines — from traditional Indian dishes 
          to authentic Chinese flavors. Every meal is prepared by professional chefs using 
          the freshest ingredients. Choose <strong>self-service</strong> or enjoy 
          <strong> free room delivery</strong>.
        </p>
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          alt="Dining Area"
        />
      </div>

      {/* ===== MENU SECTION ===== */}
      <div className="menu-section">
        <h2>Our Signature Menu</h2>
        <p className="menu-intro">
          Explore our delicious vegetarian, non-vegetarian, and Chinese delicacies — carefully crafted for food lovers.
        </p>

        <div className="menu-grid">
          {/* VEG MENU */}
          <div className="menu-block">
            <h3>🥗 Vegetarian Delights</h3>
            <div className="menu-item">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQRQMKHs5qBBmBwVN6e7UTPlt3PpK2c6T8XA&s" alt="Paneer Butter Masala" />
              <div className="menu-info">
                <h4>Paneer Butter Masala <span>₹250</span></h4>
                <p>Rich and creamy curry with soft paneer cubes.</p>
              </div>
            </div>
            <div className="menu-item">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4kLMn_YJz4DEPNat_gUTF_QWOxqKiIRWMQw&s" alt="Dal Tadka" />
              <div className="menu-info">
                <h4>Dal Tadka <span>₹180</span></h4>
                <p>Classic yellow lentils with spicy tadka.</p>
              </div>
            </div>
            <div className="menu-item">
              <img src="https://www.madhuseverydayindian.com/wp-content/uploads/2022/11/easy-vegetable-biryani.jpg" alt="Veg Biryani" />
              <div className="menu-info">
                <h4>Veg Biryani <span>₹220</span></h4>
                <p>Fragrant rice with garden-fresh vegetables.</p>
              </div>
            </div>
          </div>

          {/* NON VEG MENU */}
          <div className="menu-block">
            <h3>🍗 Non-Veg Specials</h3>
            <div className="menu-item">
              <img src="https://images.unsplash.com/photo-1562967914-608f82629710" alt="Butter Chicken" />
              <div className="menu-info">
                <h4>Butter Chicken <span>₹320</span></h4>
                <p>Juicy chicken cooked in creamy tomato gravy.</p>
              </div>
            </div>
            <div className="menu-item">
              <img src="https://vismaifood.com/storage/app/uploads/public/912/551/ed8/thumb__700_0_0_0_auto.jpg" alt="Mutton Biryani" />
              <div className="menu-info">
                <h4>Mutton Biryani <span>₹350</span></h4>
                <p>Slow-cooked rice layered with tender mutton.</p>
              </div>
            </div>
            <div className="menu-item">
              <img src="https://vaya.in/recipes/wp-content/uploads/2018/04/Kerala-Fish-Curry.jpg" alt="Fish Curry" />
              <div className="menu-info">
                <h4>Fish Curry <span>₹280</span></h4>
                <p>Fresh fish simmered in spicy coconut gravy.</p>
              </div>
            </div>
          </div>

          {/* CHINESE MENU */}
          <div className="menu-block">
            <h3>🍜 Chinese Specials</h3>
            <div className="menu-item">
              <img src="https://shwetainthekitchen.com/wp-content/uploads/2020/07/IMG_0100.jpg" alt="Noodles" />
              <div className="menu-info">
                <h4>Veg Hakka Noodles <span>₹200</span></h4>
                <p>Stir-fried noodles with fresh veggies and sauces.</p>
              </div>
            </div>
            <div className="menu-item">
              <img src="https://storage.googleapis.com/cscom-2019.appspot.com/uploads/2018/08/Cabbage-Manchurian.jpg" alt="Manchurian" />
              <div className="menu-info">
                <h4>Veg Manchurian <span>₹210</span></h4>
                <p>Spicy, tangy gravy with fried veggie balls.</p>
              </div>
            </div>
            <div className="menu-item">
              <img src="https://www.sharmispassions.com/wp-content/uploads/2018/03/chicken-fried-rice7-500x500.jpg" alt="Fried Rice" />
              <div className="menu-info">
                <h4>Chicken Fried Rice <span>₹250</span></h4>
                <p>Golden rice tossed with chicken and soy flavor.</p>
              </div>
            </div>
          </div>

          {/* SPECIAL THALIS */}
          <div className="menu-block">
            <h3>🍱 Special Thalis</h3>
            <div className="menu-item">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQueCeUq00nnyLe4iaHIaGL5he_ZeVAvUYGmQ&s" alt="Veg Thali" />
              <div className="menu-info">
                <h4>Veg Thali <span>₹280</span></h4>
                <p>Complete Indian meal with dal, sabzi, rice, roti & sweet.</p>
              </div>
            </div>
            <div className="menu-item">
              <img src="https://images.unsplash.com/photo-1627308595229-7830a5c91f9f" alt="Non Veg Thali" />
              <div className="menu-info">
                <h4>Non-Veg Thali <span>₹350</span></h4>
                <p>Delicious combo of chicken curry, rice, naan & dessert.</p>
              </div>
            </div>
            <div className="menu-item">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTwVX3J4HBKmgOyrOy9CGJ7F6hMgVk7Tmuiw&s" alt="Chinese Thali" />
              <div className="menu-info">
                <h4>Chinese Thali <span>₹300</span></h4>
                <p>Noodles, fried rice, manchurian & spring rolls combo.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== CUSTOMER REVIEWS ===== */}
      <div className="food-reviews">
        <h2>Customer Reviews</h2>
        <div className="review-container">
          <div className="review">
            <p>“Amazing food quality! Chinese noodles and butter chicken were superb.”</p>
            <h4>⭐️⭐️⭐️⭐️⭐️ - Ravi Sharma</h4>
          </div>
          <div className="review">
            <p>“Loved the Veg Thali. It felt like home food — warm and authentic.”</p>
            <h4>⭐️⭐️⭐️⭐️ - Priya Mehta</h4>
          </div>
          <div className="review">
            <p>“Best Mutton Biryani I’ve ever tasted. Worth every rupee!”</p>
            <h4>⭐️⭐️⭐️⭐️⭐️ - Karan Singh</h4>
          </div>
        </div>
      </div>
            <Footer />
    </section>
  )
}

export default Food
