import React from "react";
import { useI18n } from "../i18n/LanguageContext";

const Skills = () => {
  const { t } = useI18n();
  const section = t.skills;
  if (!section) return null;

  return (
    <section id="competences" className="section-padding">
      <div className="container-xl story-grid">
        <div className="story-sticky">
          <p className="section-eyebrow">{section.eyebrow}</p>
          <h2 className="display section-display">{section.heading}</h2>
        </div>

        <div>
          <dl className="skill-list">
            {section.groups.map((group) => (
              <div key={group.category} className="skill-row">
                <dt>{group.category}</dt>
                <dd>{group.items.join(" · ")}</dd>
              </div>
            ))}
            <div className="skill-row">
              <dt>{section.languagesTitle}</dt>
              <dd>
                <ul>
                  {section.spoken.map((language) => (
                    <li key={language.name}>
                      {language.name}
                      <span> · {language.level}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Skills;
