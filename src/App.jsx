
import s from './App.module.css'

import bannerPic from '.assets/images/'
import card1 from '.assets/images/'
import card2 from '.assets/images/'
import card3 from '.assets/images/'


function App() {

  return (
    <>
    <nav>
      <a href="h1"></a>
      <a href="h2"></a>
      <a href="h3"></a>
    </nav>
    <main>
      <section id="s1" className={s.s1}>
        <h1>Titulo</h1>
      </section>
      <section id="s2">
        <div className={s.left}>
          <img src="" alt="" />
        </div>
        <div className={s.right}>
          <h2>Subtitulo</h2>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam, error! Id ex reiciendis architecto ad doloremque enim deserunt ullam nihil quibusdam? Doloribus illum iste, odit nostrum voluptates totam eum ipsam.
          Dolorum veniam molestiae culpa vero voluptatem, consequuntur tenetur nobis magni nulla aperiam harum accusamus facilis natus eum deserunt atque hic fugit. Commodi voluptatum quas debitis distinctio voluptatibus sunt necessitatibus ipsa.
          Labore explicabo inventore neque voluptas illum eveniet eaque rerum, nihil placeat impedit? Tempora obcaecati fugit quia et vitae, saepe eum! Quasi doloribus nemo repellendus officia dolores enim perferendis voluptates necessitatibus.</p>
        </div>
      </section>
      <section id="s3">
        <div className={s.card}>
          <img src="./images/img1.png" alt="" />
          <div className={s.cardTexts}>
            <h3>Texto Card</h3>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Magnam repudiandae quae adipisci quisquam magni animi et provident, dolorem earum aut dolor enim recusandae accusantium sit unde reprehenderit. Ex, id excepturi!
            Impedit, molestiae quo inventore voluptates iste consectetur, dolore quam tempora quae fugiat ex mollitia ipsa magnam optio magni debitis quibusdam praesentium doloremque at. Delectus cumque officia corrupti soluta recusandae enim.
            Provident sapiente quam vero eaque temporibus non mollitia quaerat expedita itaque excepturi harum voluptate sequi magni illo, aliquam explicabo cum nostrum, ipsam voluptatum. Beatae deleniti, minima inventore iusto praesentium impedit?</p>
          </div>
          <img src="./images/img2.png" alt="" />
          <div className={s.cardTexts}>
            <h3>Texto Card</h3>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Magnam repudiandae quae adipisci quisquam magni animi et provident, dolorem earum aut dolor enim recusandae accusantium sit unde reprehenderit. Ex, id excepturi!
            Impedit, molestiae quo inventore voluptates iste consectetur, dolore quam tempora quae fugiat ex mollitia ipsa magnam optio magni debitis quibusdam praesentium doloremque at. Delectus cumque officia corrupti soluta recusandae enim.
            Provident sapiente quam vero eaque temporibus non mollitia quaerat expedita itaque excepturi harum voluptate sequi magni illo, aliquam explicabo cum nostrum, ipsam voluptatum. Beatae deleniti, minima inventore iusto praesentium impedit?</p>
          </div>
          <img src="./images/img3.png" alt="" />
          <div className={s.cardTexts}>
            <h3>Texto Card</h3>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Magnam repudiandae quae adipisci quisquam magni animi et provident, dolorem earum aut dolor enim recusandae accusantium sit unde reprehenderit. Ex, id excepturi!
            Impedit, molestiae quo inventore voluptates iste consectetur, dolore quam tempora quae fugiat ex mollitia ipsa magnam optio magni debitis quibusdam praesentium doloremque at. Delectus cumque officia corrupti soluta recusandae enim.
            Provident sapiente quam vero eaque temporibus non mollitia quaerat expedita itaque excepturi harum voluptate sequi magni illo, aliquam explicabo cum nostrum, ipsam voluptatum. Beatae deleniti, minima inventore iusto praesentium impedit?</p>
          </div>
        </div>
      </section>
    </main>
     <footer></footer>
    </>
  )
}

export default App
