import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { useI18n } from '../../core/i18n';
import { profileData } from '../../data/profileData';
import { Button } from '../../shared/ui/Button';
import { GithubIcon, LinkedinIcon } from '../../shared/ui/Icons';
import { downloadCv } from '../../shared/lib/downloadCv';
import './ContactSection.css';

export const ContactSection: React.FC = () => {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Sem acesso à área de transferência: o e-mail está visível na tela.
    }
  };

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
    <section id="contato" className="contact">
      <div className="contact__inner">
        <p className="contact__number" aria-hidden="true">05</p>
        <h2>{t.contact.title}</h2>
        <p className="contact__intro">{t.contact.intro}</p>

        <div className="contact__email-row">
          <div>
            <p className="contact__email-label">{t.contact.emailLabel}</p>
            <a className="contact__email" href={`mailto:${profileData.email}`}>
              {profileData.email}
            </a>
          </div>
          <button type="button" className="contact__copy" onClick={copyEmail}>
            {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
            {copied ? t.contact.emailCopied : t.contact.copyEmail}
          </button>
        </div>

        <div className="contact__actions">
          <Button variant="onDark" href={`mailto:${profileData.email}`}>
            <Mail size={18} aria-hidden="true" />
            {t.contact.sendEmail}
          </Button>
          <Button variant="onDark" onClick={handleDownloadCv} disabled={downloading}>
            <Download size={18} aria-hidden="true" />
            {downloading ? t.hero.downloadingCv : t.contact.downloadCv}
          </Button>
        </div>

        <div className="contact__socials">
          {github && (
            <a href={github.url} target="_blank" rel="noreferrer">
              <GithubIcon size={20} />
              <span>GitHub · {github.username}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          {linkedin && (
            <a href={linkedin.url} target="_blank" rel="noreferrer">
              <LinkedinIcon size={20} />
              <span>LinkedIn · {linkedin.username}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
