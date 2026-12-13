import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useSnackbar } from 'notistack';
import { ENTREPRISE } from '../../constants/entreprise';
import styles from './FormulaireDevis.module.css';

// Formulaire « Demandez un devis ». Le site n'a pas de serveur : une fois les champs validés, la
// demande s'ouvre, déjà rédigée, dans la messagerie du visiteur, adressée à Union Piscines.

const INTERETS = [
  'Vente et construction de piscine en coque',
  'Vente de piscines maçonnées avec membrane armée',
  'Vente de piscine hors-sol',
  'Rénovation de piscine',
  'Dépannage et entretien de piscine et spa',
  'Vente et installation de spa',
  'Pompes à chaleur – Locaux techniques',
  'Couverture – Bâche – Volet',
  'Produits et accessoires pour piscine',
  'Salon et mobilier de jardin',
];

type Champ = 'nom' | 'telephone' | 'email' | 'message';

const FORMAT_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMAT_TELEPHONE = /^[0-9 +().-]{10,}$/;

// Renvoie, pour chaque champ invalide, le message à afficher au visiteur.
function valider(donnees: Record<Champ, string>): Partial<Record<Champ, string>> {
  const erreurs: Partial<Record<Champ, string>> = {};
  if (donnees.nom.trim() === '') {
    erreurs.nom = 'Indiquez votre nom.';
  }
  if (donnees.telephone.trim() !== '' && !FORMAT_TELEPHONE.test(donnees.telephone.trim())) {
    erreurs.telephone = 'Le numéro de téléphone semble incomplet.';
  }
  if (!FORMAT_EMAIL.test(donnees.email.trim())) {
    erreurs.email = 'Indiquez une adresse e-mail valide.';
  }
  if (donnees.message.trim() === '') {
    erreurs.message = 'Décrivez votre projet en quelques mots.';
  }
  return erreurs;
}

export default function FormulaireDevis() {
  const { enqueueSnackbar } = useSnackbar();
  const formulaire = useRef<HTMLFormElement>(null);
  const [erreurs, setErreurs] = useState<Partial<Record<Champ, string>>>({});

  function envoyer(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
    const champs = new FormData(evenement.currentTarget);
    const lire = (nom: string) => String(champs.get(nom) ?? '');
    const donnees = {
      nom: lire('nom'),
      telephone: lire('telephone'),
      email: lire('email'),
      message: lire('message'),
    };
    const nouvellesErreurs = valider(donnees);
    setErreurs(nouvellesErreurs);

    const premierChamp = Object.keys(nouvellesErreurs)[0];
    if (premierChamp) {
      formulaire.current?.querySelector<HTMLElement>(`[name="${premierChamp}"]`)?.focus();
      enqueueSnackbar(Object.values(nouvellesErreurs).join(' '), { variant: 'error' });
      return;
    }

    const corps = [
      `Nom : ${donnees.nom}`,
      `Téléphone : ${donnees.telephone || 'non renseigné'}`,
      `E-mail : ${donnees.email}`,
      `Intéressé(e) par : ${lire('interet')}`,
      '',
      donnees.message,
    ].join('\n');
    window.location.href = `${ENTREPRISE.emailLien}?subject=${encodeURIComponent(
      `Demande de devis — ${lire('interet')}`,
    )}&body=${encodeURIComponent(corps)}`;
    enqueueSnackbar('Votre messagerie s’ouvre avec votre demande : il ne reste qu’à l’envoyer.', {
      variant: 'success',
    });
  }

  return (
    <form ref={formulaire} className={styles.formulaire} onSubmit={envoyer} noValidate>
      <h2 className={styles.titre}>Demandez un devis</h2>
      <div className={styles.ligne}>
        <label className={styles.champ}>
          Nom
          <input
            type="text"
            name="nom"
            autoComplete="name"
            required
            aria-invalid={erreurs.nom ? true : undefined}
            className={styles.saisie}
          />
        </label>
        <label className={styles.champ}>
          Téléphone
          <input
            type="tel"
            name="telephone"
            autoComplete="tel"
            aria-invalid={erreurs.telephone ? true : undefined}
            className={styles.saisie}
          />
        </label>
      </div>
      <label className={styles.champ}>
        E-mail
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          aria-invalid={erreurs.email ? true : undefined}
          className={styles.saisie}
        />
      </label>
      <label className={styles.champ}>
        Je suis intéressé(e) par
        <select name="interet" className={styles.saisie}>
          {INTERETS.map((interet) => (
            <option key={interet}>{interet}</option>
          ))}
        </select>
      </label>
      <label className={styles.champ}>
        Votre message
        <textarea
          name="message"
          rows={5}
          required
          aria-invalid={erreurs.message ? true : undefined}
          className={`${styles.saisie} ${styles.message}`}
        />
      </label>
      <button type="submit" className={styles.envoyer}>
        Envoyer
      </button>
    </form>
  );
}
