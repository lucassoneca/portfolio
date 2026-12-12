import React, { useState } from 'react';
import { ArrowDown, Download, Mail } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import { profileData } from '../../data/profileData';
import { profilePhotoUrl } from '../../assets/profilePhoto';
import { Button } from '../../shared/ui/Button';
import { GithubIcon, LinkedinIcon } from '../../shared/ui/Icons';
import { downloadCv } from '../../shared/lib/downloadCv';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
  const { t, l } = useI18n();
  const [downloading, setDownloading] = useState(false);

  const handleDownloadCv = async () => {
    setDownloading(true);
    try {
      await downloadCv();
    } finally {
      setDownloading(false);
    }
  };

  const github = profileData.socialLinks.find((link) => link.platform === 'github');
  const linkedin = profileData.socialLinks.find((link) => link.platform === 'linkedin');

  return (
    <section id="inicio" className="hero">
      <div className="hero__inner">
        <div className="hero__text animate-fade-up">
          <p className="hero__greeting">{t.hero.greeting}</p>
          <h1 className="hero__name">{profileData.fullName}</h1>
          <p className="hero__role">{l(profileData.role)}</p>
          <p className="hero__headline">{l(profileData.headline)}</p>
          <p className="hero__intro">{l(profileData.intro)}</p>

          <div className="hero__actions">
            <Button href="#projetos">
              {t.hero.viewProjects}
              <ArrowDown size={18} aria-hidden="true" />
            </Button>
            <Button variant="secondary" onClick={handleDownloadCv} disabled={downloading}>
              <Download size={18} aria-hidden="true" />
              {downloading ? t.hero.downloadingCv : t.hero.downloadCv}
            </Button>
          </div>

          <div className="hero__socials">
            {github && (
              <a href={github.url} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubIcon size={20} />
                <span>{github.username}</span>
              </a>
            )}
            {linkedin && (
              <a href={linkedin.url} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedinIcon size={20} />
                <span>{linkedin.username}</span>
              </a>
            )}
            <a href={`mailto:${profileData.email}`} aria-label="E-mail">
              <Mail size={20} aria-hidden="true" />
              <span>{profileData.email}</span>
            </a>
          </div>
        </div>

        <figure className="hero__photo animate-fade-up animate-delay-1">
          <img src={profilePhotoUrl} alt={t.hero.photoAlt} width={480} height={600} />
        </figure>
      </div>

      <div className="hero__stack">
        <p className="hero__stack-label">{t.hero.stackLabel}</p>
        <ul>
          {profileData.stackStrip.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};
