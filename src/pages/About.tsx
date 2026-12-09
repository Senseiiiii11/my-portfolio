const skillGroups = [
  { title: 'Web foundations', skills: ['HTML', 'CSS'] },
  { title: 'Programming', skills: ['JavaScript', 'TypeScript'] },
  { title: 'Frontend library', skills: ['React'] },
];

function About() {
  return (
    <div className="page-width inner-page">
      <section className="page-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE INTRODUCTION</p>
        <h1>About <span className="gradient-text">me.</span></h1>
        <p>Getting better one project, one problem, and one line of code at a time.</p>
      </section>

      <section className="about-layout">
        <article className="about-main-card section-card">
          <div className="about-monogram">SK<span>.</span></div>
          <p className="eyebrow">WHO I AM</p>
          <h2>A student with a passion for building on the web.</h2>
          <p>
            My name is Stephen Kyle E. Patalinghug, and I am taking Bachelor of Science in
            Information Technology (BSIT) at Cebu Technological University – Danao Campus.
          </p>
          <p>
            I am developing my skills in web development, especially in creating clean,
            responsive interfaces with HTML, CSS, JavaScript, React, and TypeScript. I enjoy
            learning how websites work and applying what I learn through practical projects.
          </p>
          <p>
            My goal is to keep improving as a developer, build useful applications, and become
            more confident turning ideas into working solutions.
          </p>
        </article>

        <aside className="about-side-column">
          <article className="section-card education-card">
            <p className="eyebrow">EDUCATION</p>
            <div className="education-icon">✦</div>
            <h3>Cebu Technological University</h3>
            <p className="education-campus">Danao Campus</p>
            <span className="education-course">Bachelor of Science in Information Technology</span>
          </article>

          <article className="section-card approach-card">
            <p className="eyebrow">MY APPROACH</p>
            <h3>Learn. Build. Improve.</h3>
            <p>I believe consistent practice and curiosity are key to becoming a better developer.</p>
          </article>
        </aside>
      </section>

      <section className="skills-section">
        <div className="section-heading-row">
          <div><p className="eyebrow">WHAT I'M WORKING WITH</p><h2>My skill set</h2></div>
          <span className="muted-note">A growing toolkit</span>
        </div>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article className="skill-group-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="technology-list">
                {group.skills.map((skill) => <span className="technology-tag" key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
