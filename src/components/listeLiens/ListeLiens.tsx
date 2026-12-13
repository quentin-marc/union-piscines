import { Download, FileText } from 'lucide-react';
import styles from './ListeLiens.module.css';

// Liste de documents à télécharger (catalogues), en deux colonnes dès la tablette.

export interface Document {
  libelle: string;
  lien: string;
}

interface ListeLiensProps {
  documents: readonly Document[];
}

export default function ListeLiens({ documents }: ListeLiensProps) {
  return (
    <ul className={styles.liste}>
      {documents.map((document) => (
        <li key={document.libelle} className={styles.ligne}>
          <a href={document.lien} className={styles.lien} download>
            <FileText size={22} aria-hidden="true" className={styles.icone} />
            <span className={styles.libelle}>{document.libelle}</span>
            <Download size={20} aria-hidden="true" className={styles.telecharger} />
          </a>
        </li>
      ))}
    </ul>
  );
}
