CREATE TYPE "filiere_salle" AS ENUM ('DEVELOPPEMENT_WEB', 'MARKETING_DIGITAL', 'DIGITAL_CREATOR');
CREATE TYPE "role_utilisateur" AS ENUM ('RESPONSABLE', 'COACH');
CREATE TYPE "etat_ordinateur" AS ENUM ('EN_SERVICE', 'INDISPONIBLE');
CREATE TYPE "etat_retour" AS ENUM ('CORRECT', 'ABIME');
CREATE TYPE "statut_emprunt" AS ENUM ('EN_COURS', 'CLOTURE');

CREATE TABLE "salle" (
  "id_salle" UUID NOT NULL,
  "nom_salle" VARCHAR(50) NOT NULL,
  "filiere_salle" "filiere_salle" NOT NULL,
  CONSTRAINT "salle_pkey" PRIMARY KEY ("id_salle")
);

CREATE TABLE "utilisateur" (
  "id_utilisateur" UUID NOT NULL,
  "nom_utilisateur" VARCHAR(100) NOT NULL,
  "email_utilisateur" VARCHAR(150) NOT NULL,
  "mdp_hache" VARCHAR(255) NOT NULL,
  "role_utilisateur" "role_utilisateur" NOT NULL,
  "id_salle_geree" UUID,
  CONSTRAINT "utilisateur_pkey" PRIMARY KEY ("id_utilisateur"),
  CONSTRAINT "utilisateur_id_salle_geree_fkey"
    FOREIGN KEY ("id_salle_geree") REFERENCES "salle"("id_salle")
    ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE "apprenant" (
  "id_apprenant" UUID NOT NULL,
  "nom_apprenant" VARCHAR(50) NOT NULL,
  "prenom_apprenant" VARCHAR(50) NOT NULL,
  "id_salle" UUID NOT NULL,
  CONSTRAINT "apprenant_pkey" PRIMARY KEY ("id_apprenant"),
  CONSTRAINT "apprenant_id_salle_fkey"
    FOREIGN KEY ("id_salle") REFERENCES "salle"("id_salle")
    ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE "ordinateur" (
  "id_ordinateur" UUID NOT NULL,
  "code_inventaire" VARCHAR(50) NOT NULL,
  "description_ord" VARCHAR(255),
  "etat_ordinateur" "etat_ordinateur" NOT NULL DEFAULT 'EN_SERVICE',
  "numero_serie" VARCHAR(50) NOT NULL,
  "marque" VARCHAR(50) NOT NULL,
  "modele" VARCHAR(100) NOT NULL,
  "etat_physique" VARCHAR(100) NOT NULL,
  "configuration" VARCHAR(255),
  "observations" VARCHAR(255),
  CONSTRAINT "ordinateur_pkey" PRIMARY KEY ("id_ordinateur")
);

CREATE TABLE "affectation" (
  "id_affectation" UUID NOT NULL,
  "date_debut_affect" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "date_fin_affect" TIMESTAMPTZ(3),
  "id_ordinateur" UUID NOT NULL,
  "id_salle" UUID NOT NULL,
  CONSTRAINT "affectation_pkey" PRIMARY KEY ("id_affectation"),
  CONSTRAINT "affectation_id_ordinateur_fkey"
    FOREIGN KEY ("id_ordinateur") REFERENCES "ordinateur"("id_ordinateur")
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "affectation_id_salle_fkey"
    FOREIGN KEY ("id_salle") REFERENCES "salle"("id_salle")
    ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE "emprunt" (
  "id_emprunt" UUID NOT NULL,
  "date_heure_emprunt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "date_heure_prevue" TIMESTAMPTZ(3) NOT NULL,
  "date_heure_retour" TIMESTAMPTZ(3),
  "etat_retour" "etat_retour",
  "remarque_retour" VARCHAR(255),
  "accessoires_remis" VARCHAR(255),
  "statut_emprunt" "statut_emprunt" NOT NULL DEFAULT 'EN_COURS',
  "id_apprenant" UUID NOT NULL,
  "id_ordinateur" UUID NOT NULL,
  "id_utilisateur_autorisation" UUID NOT NULL,
  "id_utilisateur_reception" UUID,
  CONSTRAINT "emprunt_pkey" PRIMARY KEY ("id_emprunt"),
  CONSTRAINT "emprunt_id_apprenant_fkey"
    FOREIGN KEY ("id_apprenant") REFERENCES "apprenant"("id_apprenant")
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "emprunt_id_ordinateur_fkey"
    FOREIGN KEY ("id_ordinateur") REFERENCES "ordinateur"("id_ordinateur")
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "emprunt_id_utilisateur_autorisation_fkey"
    FOREIGN KEY ("id_utilisateur_autorisation") REFERENCES "utilisateur"("id_utilisateur")
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "emprunt_id_utilisateur_reception_fkey"
    FOREIGN KEY ("id_utilisateur_reception") REFERENCES "utilisateur"("id_utilisateur")
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "emprunt_cloture_complete_check" CHECK (
    ("statut_emprunt" = 'CLOTURE'
      AND "date_heure_retour" IS NOT NULL
      AND "etat_retour" IS NOT NULL
      AND "accessoires_remis" IS NOT NULL
      AND BTRIM("accessoires_remis") <> ''
      AND "id_utilisateur_reception" IS NOT NULL)
    OR
    ("statut_emprunt" = 'EN_COURS' AND "date_heure_retour" IS NULL)
  )
);

CREATE TABLE "parametre" (
  "id_parametre" UUID NOT NULL,
  "cle_parametre" VARCHAR(50) NOT NULL,
  "valeur_parametre" VARCHAR(100) NOT NULL,
  CONSTRAINT "parametre_pkey" PRIMARY KEY ("id_parametre")
);

CREATE TABLE "journal_audit" (
  "id_journal" UUID NOT NULL,
  "action_journal" VARCHAR(100) NOT NULL,
  "cible_journal" VARCHAR(255) NOT NULL,
  "date_heure_log" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "id_utilisateur" UUID NOT NULL,
  CONSTRAINT "journal_audit_pkey" PRIMARY KEY ("id_journal"),
  CONSTRAINT "journal_audit_id_utilisateur_fkey"
    FOREIGN KEY ("id_utilisateur") REFERENCES "utilisateur"("id_utilisateur")
    ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "salle_nom_salle_key" ON "salle"("nom_salle");
CREATE UNIQUE INDEX "utilisateur_email_utilisateur_key" ON "utilisateur"("email_utilisateur");
CREATE UNIQUE INDEX "utilisateur_id_salle_geree_key" ON "utilisateur"("id_salle_geree");
CREATE UNIQUE INDEX "ordinateur_code_inventaire_key" ON "ordinateur"("code_inventaire");
CREATE UNIQUE INDEX "ordinateur_numero_serie_key" ON "ordinateur"("numero_serie");
CREATE UNIQUE INDEX "parametre_cle_parametre_key" ON "parametre"("cle_parametre");

CREATE INDEX "apprenant_id_salle_idx" ON "apprenant"("id_salle");
CREATE INDEX "affectation_id_salle_idx" ON "affectation"("id_salle");
CREATE INDEX "emprunt_id_apprenant_idx" ON "emprunt"("id_apprenant");
CREATE INDEX "emprunt_id_ordinateur_idx" ON "emprunt"("id_ordinateur");
CREATE INDEX "emprunt_id_utilisateur_autorisation_idx" ON "emprunt"("id_utilisateur_autorisation");
CREATE INDEX "emprunt_id_utilisateur_reception_idx" ON "emprunt"("id_utilisateur_reception");
CREATE INDEX "journal_audit_id_utilisateur_idx" ON "journal_audit"("id_utilisateur");

CREATE UNIQUE INDEX "emprunt_un_seul_en_cours_par_apprenant"
  ON "emprunt"("id_apprenant") WHERE "statut_emprunt" = 'EN_COURS';
CREATE UNIQUE INDEX "emprunt_un_seul_en_cours_par_ordinateur"
  ON "emprunt"("id_ordinateur") WHERE "statut_emprunt" = 'EN_COURS';
CREATE UNIQUE INDEX "affectation_courante_par_ordinateur"
  ON "affectation"("id_ordinateur") WHERE "date_fin_affect" IS NULL;
