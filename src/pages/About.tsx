import { Link } from 'react-router'
import { Look } from '../components/Look'
import { PORTFOLIO } from '../data/site'

export const About = () => (
  <div className="about">
    <header>
      <h1>A border is where two things meet</h1>
      <p>In Bangla, <i>paar</i> is the bank of a river and also the woven border of a sari. Nodipaar is a concept label built on that idea: clothes for people who move between home and work, old and new, quiet and loud.</p>
    </header>
    <Look name="cutting" ratio={0.667} sizes="100vw" alt="Hands cutting dark fabric on a table" />
    <div className="about__cols">
      <section><h2>Planned as a set</h2><p>Every piece lists three others it works with. If something had no partners, it did not make the collection.</p></section>
      <section><h2>Colour first</h2><p>We start from things you can see on a walk in Dhaka: banana leaves, wet clay, a krishnochura tree in May. The names come from there too.</p></section>
      <section><h2>Made to be repaired</h2><p>Plain seams, spare buttons and fabrics a neighbourhood tailor can work with.</p></section>
    </div>
    <section className="about__demo">
      <Look name="sewing" ratio={0.667} sizes="(min-width: 900px) 50vw, 100vw" alt="Hands guiding fabric through a sewing machine" />
      <div>
        <h2>About this website</h2>
        <p>Nodipaar does not exist. The name, products and prices were invented to show what an online store can look like and how it can work. Shanjidul Hasan Rohan designed and built it.</p>
        <p><a className="button" href={PORTFOLIO}>See more of Rohan’s work</a></p>
        <Link className="link" to="/shop">Back to the collection</Link>
      </div>
    </section>
  </div>
)
