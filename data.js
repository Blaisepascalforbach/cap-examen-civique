"use strict";

const SOURCES = {
  format: "https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/",
  law: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000052130831",
  csp: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
  cr: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
  nat: "https://www.immigration.interieur.gouv.fr/documentation/guides-textes-et-brochures/questions-de-connaissance-pour-lexamen-civique-nationalite-francaise.html"
};

const PATHS = {
  csp: ["Carte de séjour pluriannuelle", "CSP"],
  cr: ["Carte de résident", "CR"],
  nat: ["Naturalisation", "Nationalité française"]
};

const THEMES = {
  republic: { title: "Valeurs de la République", official: "Principes et valeurs de la République", cue: "Liberté, égalité, fraternité et laïcité", facts: [
    ["La devise", "Liberté, Égalité, Fraternité. La liberté va de pair avec le respect des droits d’autrui."],
    ["Les symboles", "Le drapeau est bleu, blanc, rouge. La Marseillaise est l’hymne national et le 14 juillet est la fête nationale."],
    ["La laïcité", "L’État reste neutre à l’égard des religions. Chacun est libre de croire, de ne pas croire ou de changer de conviction, dans le cadre de la loi."]
  ]},
  institutions: { title: "Institutions et vote", official: "Système institutionnel et politique", cue: "Qui décide, qui vote et quel rôle joue l’Europe ?", facts: [
    ["La démocratie", "Les citoyens peuvent choisir leurs représentants. Le vote est secret. La durée du mandat présidentiel est de cinq ans."],
    ["Le Parlement et le gouvernement", "Le Parlement, formé de l’Assemblée nationale et du Sénat, vote la loi et contrôle le gouvernement. Le Premier ministre dirige l’action du gouvernement."],
    ["La commune et l’Europe", "Le conseil municipal élit le maire. Les députés du Parlement européen sont élus par les citoyens de l’Union européenne."]
  ]},
  rights: { title: "Droits et devoirs", official: "Droits et devoirs", cue: "Égalité, respect de la loi et vie avec les autres", facts: [
    ["L’égalité devant la loi", "Une personne ne peut être écartée d’un emploi ou d’un service en raison de son origine, de sa religion ou de son sexe."],
    ["Libertés et limites", "On peut donner son opinion. La loi protège aussi les autres, par exemple contre les menaces et les appels à la haine."],
    ["Les obligations", "Respecter la loi s’impose à tous. Les impôts contribuent au financement des services publics."],
  ]},
  history: { title: "Histoire, géographie et culture", official: "Histoire, géographie et culture", cue: "Dates, territoires et lieux de culture", facts: [
    ["Les repères historiques", "1789 marque le début de la Révolution française. Le 8 mai 1945 marque la fin de la Seconde Guerre mondiale en Europe. La Ve République date de 1958."],
    ["Les territoires", "La France comprend des territoires en Europe et outre-mer. Paris est la capitale. La Guadeloupe est dans les Caraïbes et La Réunion dans l’océan Indien."],
    ["Le patrimoine", "Les monuments, les œuvres et les traditions léguées par le passé font partie du patrimoine. Le Louvre est un musée et le Mont-Saint-Michel se trouve en Normandie."]
  ]},
  daily: { title: "Vie quotidienne en France", official: "Vivre dans la société française", cue: "Séjour, santé, travail et école", facts: [
    ["Les démarches de séjour", "Les informations à jour et les liens vers les démarches figurent sur Service Public. Certaines demandes se font sur le portail ANEF, selon le titre demandé."],
    ["Les soins et le travail", "La carte Vitale facilite les démarches de remboursement des soins. Le bulletin de paie indique notamment la rémunération et les cotisations."],
    ["L’école", "L’instruction est obligatoire de 3 à 16 ans. Pour une inscription dans une école publique du premier degré, la mairie est le premier interlocuteur."]
  ]}
};

const GROUPS = {
  symbols: ["republic",3], secular: ["republic",2], vote: ["institutions",3], org: ["institutions",2], eu: ["institutions",1],
  freedoms: ["rights",2], duties: ["rights",3], dates: ["history",3], geography: ["history",3], heritage: ["history",2],
  stay: ["daily",1], care: ["daily",1], work: ["daily",1], school: ["daily",1], sRepublic: ["republic",6], sRights: ["rights",6]
};
const QUESTIONS = [];
function add(group, rows) {
  for (const [id, prompt, answer, wrong, explanation, path] of rows) {
    QUESTIONS.push({id, group, theme:GROUPS[group][0], situation:group.startsWith("s") && ["sRepublic","sRights"].includes(group),
      prompt, answer, options:[answer, ...wrong], explanation, path});
  }
}

add("symbols",[
 ["devise","Quelle est la devise de la République française ?","Liberté, Égalité, Fraternité",["Paix, Travail, Solidarité","Égalité, Justice, Respect","Unité, Force, Liberté"],"La devise associe la liberté de chacun, l’égalité en droits et la fraternité entre les personnes."],
 ["drapeau","Quelles sont les couleurs du drapeau français, dans l’ordre ?","Bleu, blanc, rouge",["Rouge, bleu, blanc","Bleu, jaune, rouge","Blanc, vert, bleu"],"Depuis le côté de la hampe, on voit le bleu, puis le blanc, puis le rouge."],
 ["hymne","Quel est le nom de l’hymne national français ?","La Marseillaise",["Le Chant des partisans","L’Ode à la joie","La Parisienne"],"La Marseillaise est l’hymne national. L’Ode à la joie est l’hymne européen."],
 ["marianne","Que représente Marianne ?","La République française",["L’Union européenne","La monarchie française","Une région de France"],"On trouve notamment des bustes de Marianne dans des mairies.","cr"],
 ["fete","Quel jour célèbre-t-on la fête nationale française ?","Le 14 juillet",["Le 8 mai","Le 11 novembre","Le 1er mai"],"Le 14 juillet est la fête nationale. Le 8 mai et le 11 novembre commémorent d’autres événements.","csp"],
 ["symb","Quel symbole figure sur le sceau de la République et dans de nombreuses mairies sous la forme d’un buste ?","Marianne",["Jeanne d’Arc","La tour Eiffel","Le Parlement"],"Le buste de Marianne incarne la République dans de nombreuses mairies.","nat"]
]);
add("secular",[
 ["neutralite","Que signifie la neutralité de l’État à l’égard des religions ?","L’État ne privilégie aucune religion.",["L’État impose une religion commune.","L’État choisit la religion de ses agents.","L’État exige que les habitants renoncent à leurs convictions."],"La neutralité de l’État protège l’égalité de traitement et la liberté de conscience."],
 ["conscience","Que protège la liberté de conscience ?","Le droit de croire, de ne pas croire ou de changer de conviction.",["L’obligation de garder la religion de sa famille.","Le droit d’imposer sa conviction aux autres.","L’obligation de déclarer sa religion en mairie."],"La liberté de conscience concerne les convictions de chacun. Elle s’exerce dans le cadre de la loi."],
 ["1905","Quelle loi établit la séparation des Églises et de l’État ?","La loi du 9 décembre 1905",["La loi de 1881 sur la presse","La Constitution de 1958","La Déclaration de 1789"],"La loi du 9 décembre 1905 est le repère historique de la séparation des Églises et de l’État.","nat"]
]);
add("vote",[
 ["secret","Pourquoi utilise-t-on un isoloir pour voter ?","Pour garder son choix secret.",["Pour que le maire valide le bulletin.","Pour expliquer son vote au bureau.","Pour voir le vote des autres électeurs."],"Dans l’isoloir, chaque électeur prépare son bulletin à l’abri des regards."],
 ["mandat","Combien de temps dure un mandat du président de la République ?","Cinq ans",["Quatre ans","Six ans","Sept ans"],"Le mandat du président dure cinq ans. On l’appelle le quinquennat."],
 ["depute","Qui élit les députés de l’Assemblée nationale ?","Les électeurs français, au suffrage direct.",["Les maires des grandes villes.","Les juges du Conseil constitutionnel.","Les ministres, réunis en Conseil."],"Les citoyens électeurs votent pour leurs députés aux élections législatives."],
 ["maire","Qui élit le maire après les élections municipales ?","Le conseil municipal",["Le préfet","Les députés du département","Le gouvernement"],"Les électeurs choisissent les conseillers municipaux, puis ces conseillers élisent le maire.","cr"],
 ["majorite","À partir de quel âge peut-on voter en France si l’on remplit les autres conditions ?","18 ans",["16 ans","20 ans","21 ans"],"Le droit de vote s’exerce à partir de la majorité, à 18 ans, sous réserve des autres conditions applicables.","csp"],
 ["direct","Que veut dire « suffrage universel direct » pour l’élection présidentielle ?","Les citoyens électeurs votent eux-mêmes pour un candidat.",["Les députés désignent le président.","Les maires forment un collège qui choisit le président.","Les électeurs votent pour des personnes chargées de désigner ensuite le président."],"Le vote est direct parce que les électeurs choisissent le candidat sans intermédiaire.","nat"]
]);
add("org",[
 ["parlement","Quelles assemblées composent le Parlement français ?","L’Assemblée nationale et le Sénat",["Le Sénat et le Conseil constitutionnel","L’Assemblée nationale et le Conseil d’État","Le Conseil des ministres et le Sénat"],"Le Parlement est composé de deux assemblées. Il vote la loi et contrôle l’action du gouvernement."],
 ["pm","Qui dirige l’action du gouvernement ?","Le Premier ministre",["Le président du Sénat","Le maire de Paris","Le Conseil constitutionnel"],"Le Premier ministre dirige l’action du gouvernement."],
 ["prefet","Quel est le rôle du préfet dans un département ?","Représenter l’État dans le département.",["Présider le conseil municipal de chaque commune.","Élire les députés du département.","Diriger l’Assemblée nationale."],"Le préfet représente l’État. Le maire intervient à l’échelle de la commune.","cr"],
 ["pouvoirs","Pourquoi distingue-t-on les pouvoirs législatif, exécutif et judiciaire ?","Pour limiter la concentration des pouvoirs.",["Pour permettre au gouvernement de juger les personnes.","Pour réserver le vote des lois aux juges.","Pour confier les tribunaux au Parlement."],"La séparation des pouvoirs distingue les fonctions pour éviter leur concentration entre les mêmes mains.","nat"]
]);
add("eu",[
 ["euro","Quelle monnaie utilise-t-on en France métropolitaine ?","L’euro",["Le franc suisse","La livre sterling","Le dollar"],"La France fait partie des États membres qui utilisent l’euro."],
 ["pe","Qui élit les députés au Parlement européen ?","Les citoyens de l’Union européenne qui votent aux élections européennes.",["Les chefs de gouvernement, seuls.","Les juges des États membres.","Les présidents des assemblées nationales."],"Le Parlement européen est élu directement par les citoyens de l’Union européenne.","nat"]
]);
add("freedoms",[
 ["egalite","Que signifie l’égalité entre les femmes et les hommes ?","Les femmes et les hommes ont les mêmes droits.",["Les femmes et les hommes doivent exercer les mêmes métiers.","Les droits dépendent du choix de leur employeur.","L’égalité concerne uniquement le droit de vote."],"L’égalité en droits s’applique notamment au travail, à la citoyenneté et à l’accès aux services."],
 ["opinion","La liberté d’expression permet-elle de menacer quelqu’un ?","Non, les menaces peuvent être sanctionnées.",["Oui, dès que le message est écrit.","Oui, si la personne est connue.","Oui, si le message est publié en ligne."],"La liberté d’expression protège le débat. Les menaces peuvent porter atteinte aux droits d’autrui et être punies."],
 ["ddhc","De quelle année date la Déclaration des droits de l’homme et du citoyen ?","1789",["1848","1905","1958"],"La Déclaration de 1789 affirme notamment l’égalité en droits et des libertés fondamentales.","nat"]
]);
add("duties",[
 ["impots","À quoi servent notamment les impôts ?","À financer des services publics.",["À payer seulement le salaire des élus.","À financer uniquement les entreprises privées.","À remplacer les cotisations de tous les salariés."],"Les recettes publiques participent notamment au financement de l’école, de la justice et des infrastructures."],
 ["loi","Qui doit respecter la loi française sur le territoire ?","Toute personne, quelle que soit sa nationalité.",["Uniquement les personnes qui peuvent voter.","Uniquement les personnes nées en France.","Uniquement les personnes majeures."],"La loi s’applique à tous. L’âge ou la situation peuvent modifier certaines obligations, mais ne dispensent pas globalement de la respecter."],
 ["regle","Pourquoi les règles de circulation s’appliquent-elles aussi aux cyclistes ?","Pour protéger les usagers qui partagent la route.",["Pour donner toujours la priorité aux vélos.","Pour réserver les pistes aux adultes.","Pour obliger chacun à utiliser une voiture."],"Les règles de circulation organisent les déplacements et la sécurité de tous."],
 ["jure","Quel peut être le rôle d’un citoyen appelé comme juré d’assises ?","Participer au jugement aux côtés de magistrats.",["Décider seul de la peine.","Rédiger de nouvelles lois.","Remplacer l’avocat de la personne accusée."],"Un juré siège avec les magistrats et participe aux décisions dans une cour d’assises.","nat"]
]);
add("dates",[
 ["revolution","En quelle année commence la Révolution française ?","1789",["1870","1914","1958"],"1789 est l’année de la prise de la Bastille et de la Déclaration des droits de l’homme et du citoyen."],
 ["victoire","Que commémore le 8 mai en France ?","La victoire de 1945 et la fin de la Seconde Guerre mondiale en Europe.",["L’armistice de 1918.","La prise de la Bastille.","La création de la Ve République."],"Le 8 mai 1945 marque la victoire des Alliés en Europe. L’armistice de 1918 est commémoré le 11 novembre."],
 ["cinquieme","De quand date la Constitution de la Ve République ?","1958",["1789","1905","1945"],"La Constitution de 1958 fonde la Ve République."],
 ["femmes","En quelle année les femmes obtiennent-elles le droit de vote en France ?","1944",["1918","1936","1958"],"Le droit de vote leur est reconnu en 1944. Elles votent pour la première fois en 1945.","cr"]
]);
add("geography",[
 ["paris","Quelle est la capitale de la France ?","Paris",["Lyon","Marseille","Strasbourg"],"Paris est la capitale de la France."],
 ["reunion","Dans quel océan se trouve La Réunion ?","L’océan Indien",["L’océan Atlantique","L’océan Arctique","L’océan Pacifique"],"La Réunion est une île française de l’océan Indien."],
 ["guadeloupe","Dans quelle région du monde se trouve la Guadeloupe ?","Dans les Caraïbes",["Dans l’océan Indien","Dans la Méditerranée","Dans le Pacifique Sud"],"La Guadeloupe fait partie des Antilles, dans les Caraïbes."],
 ["frontiere","Quel pays partage une frontière terrestre avec la France métropolitaine ?","L’Espagne",["Le Portugal","L’Irlande","Le Danemark"],"Les Pyrénées séparent une partie de la France et de l’Espagne.","csp"]
]);
add("heritage",[
 ["louvre","Qu’est-ce que le Louvre, à Paris ?","Un musée",["Une université","La mairie de Paris","Le siège du Sénat"],"Le Louvre est un musée installé dans un ancien palais."],
 ["mont","Dans quelle région se trouve le Mont-Saint-Michel ?","En Normandie",["Dans le Grand Est","En Occitanie","En Île-de-France"],"Le Mont-Saint-Michel se trouve dans le département de la Manche, en Normandie."],
 ["hugo","Qui a écrit Les Misérables ?","Victor Hugo",["Molière","Émile Zola","Albert Camus"],"Les Misérables est un roman de Victor Hugo paru au XIXe siècle.","nat"]
]);
add("stay",[
 ["sp","Où chercher une information officielle à jour sur un titre de séjour ?","Sur Service Public ou le site de la préfecture.",["Dans un commentaire anonyme.","Dans un ancien message partagé au hasard.","Sur le site du Parlement européen uniquement."],"Pour une démarche administrative, vérifie les informations sur les sites publics et pour le titre concerné."],
 ["anef","Quel portail public permet d’effectuer certaines démarches de séjour en ligne ?","L’Administration numérique pour les étrangers en France (ANEF)",["Le portail des musées nationaux","Le site du Sénat","Le site de la carte Vitale"],"L’ANEF permet certaines démarches selon la situation et le titre demandé.","cr"]
]);
add("care",[
 ["vitale","À quoi sert principalement la carte Vitale ?","À faciliter la transmission des informations pour le remboursement des soins.",["À payer l’impôt sur le revenu.","À remplacer le carnet de santé.","À inscrire un enfant à l’école."],"La carte Vitale transmet les informations nécessaires au remboursement. Elle ne sert pas de moyen de paiement."],
 ["secret-medical","Que protège le secret médical ?","Les informations de santé confiées aux professionnels.",["Les horaires d’un cabinet.","Les prix des médicaments affichés.","La liste des pharmacies dans une ville."],"Les informations sur la santé sont confidentielles selon les règles prévues par la loi.","cr"]
]);
add("work",[
 ["paie","Sur quel document le salarié retrouve-t-il sa rémunération et ses cotisations ?","Le bulletin de paie",["La carte Vitale","Un avis de rendez-vous","Le livret de famille"],"Le bulletin de paie détaille le salaire et les cotisations."],
 ["contrat","Que précise notamment un contrat de travail ?","Les conditions de la relation entre le salarié et l’employeur.",["Les dates des élections municipales.","Le montant du loyer du salarié.","Le choix du médecin de famille."],"Le contrat de travail encadre une relation professionnelle et les conditions du travail.","csp"]
]);
add("school",[
 ["instruction","À partir de quel âge l’instruction est-elle obligatoire en France ?","3 ans",["5 ans","6 ans","8 ans"],"L’instruction est obligatoire de 3 à 16 ans."],
 ["mairie-ecole","Où se renseigner d’abord pour inscrire son enfant dans une école publique du premier degré ?","À la mairie de sa commune.",["Au Parlement européen.","Au commissariat.","Au tribunal judiciaire."],"La mairie indique les démarches d’inscription à l’école publique du premier degré.","csp"]
]);
add("sRepublic",[
 ["accueil","À la mairie, deux personnes demandent le même service. L’agent préfère servir d’abord celle qui partage sa religion. Que doit-il faire ?","Appliquer les mêmes règles d’accueil aux deux personnes.",["Demander à chacune de prouver sa religion.","Refuser le service à celles qui ne croient pas.","Réserver ce service aux personnes du même culte que lui."],"Un agent public doit assurer l’égalité de traitement et rester neutre."],
 ["croire","Une personne dit qu’elle ne suit plus la religion dans laquelle elle a grandi. Que protège la laïcité dans cette situation ?","Sa liberté de changer de conviction.",["L’obligation de garder les convictions de sa famille.","L’obligation de déclarer ce choix à la mairie.","Le droit d’exiger que ses proches fassent le même choix."],"La liberté de conscience protège le choix de croire, de ne pas croire et de changer de conviction."],
 ["terrain","Un club refuse une fille en affirmant que les filles n’ont pas leur place dans le sport proposé. Quel principe est directement en jeu ?","L’égalité entre les femmes et les hommes.",["La séparation des pouvoirs.","Le secret du vote.","Le droit de grève."],"L’égalité entre les femmes et les hommes concerne aussi l’accès aux activités."],
 ["voisins","Après un dégât des eaux, des voisins organisent une aide pour les familles touchées. Quelle valeur illustre leur action ?","La fraternité",["La neutralité des agents publics","Le secret professionnel","Le suffrage direct"],"S’entraider face à une difficulté est un exemple de fraternité."],
 ["opinion-atelier","Dans un atelier, deux participants sont en désaccord sur un projet. Quelle réaction respecte leur liberté d’expression ?","Expliquer son désaccord et laisser l’autre répondre.",["Menacer l’autre pour qu’il se taise.","Demander une sanction pour toute opinion différente.","Faire parler uniquement les personnes d’accord."],"On peut discuter et critiquer une idée en respectant les droits de la personne."],
 ["service","Un agent d’accueil veut demander aux personnes leur religion avant de délivrer le même formulaire à toutes. Quel comportement respecte la laïcité ?","Remettre le formulaire selon les critères du service.",["Prévoir un formulaire différent pour chaque religion.","Ne servir que les personnes sans religion.","Décider selon les convictions de l’agent."],"Les convictions personnelles ne déterminent pas l’accès au formulaire."]
]);
add("sRights",[
 ["embauche","Une candidate est écartée d’un emploi parce qu’elle est enceinte. Que peut-elle faire ?","Demander conseil au Défenseur des droits au sujet d’une discrimination.",["Accepter que la grossesse soit un motif normal de refus.","S’adresser au bureau des élections.","Demander à changer son acte de naissance."],"La grossesse est un motif de discrimination interdit. Le Défenseur des droits peut informer et orienter."],
 ["copie","Un voisin veut connaître les résultats médicaux d’une personne en interrogeant son médecin. Comment le médecin doit-il réagir ?","Protéger la confidentialité de ces informations.",["Donner les résultats si le voisin insiste.","Afficher les résultats dans le couloir.","Envoyer les résultats aux habitants de l’immeuble."],"Les informations médicales sont protégées par le secret professionnel."],
 ["ecole","Un parent pense que l’instruction de son enfant de 7 ans est facultative. Quelle information lui donner ?","L’instruction est obligatoire à cet âge.",["L’instruction devient obligatoire à 11 ans.","L’instruction dépend du souhait des voisins.","L’instruction est facultative avant 16 ans."],"L’obligation d’instruction s’applique de 3 à 16 ans."],
 ["rue","Un ami propose de garder le téléphone qu’il vient de trouver dans un lieu public. Quelle conduite respecte le bien d’autrui ?","Le remettre à l’accueil du lieu ou au service des objets trouvés.",["Le vendre rapidement.","L’effacer pour s’en servir.","Le donner à un autre ami."],"Un objet trouvé peut avoir un propriétaire qui le cherche. Le remettre facilite sa restitution."],
 ["logement","Un propriétaire annonce qu’il refuse un dossier uniquement à cause du pays d’origine de la personne. Comment qualifier ce motif ?","Un motif de discrimination interdit.",["Un motif obligatoire pour un bail.","Un critère de sécurité accepté dans tous les cas.","Un motif qui dépend du quartier."],"L’origine est un critère de discrimination interdit, notamment dans l’accès au logement."],
 ["menace","En ligne, une personne reçoit des messages qui la menacent. Quelle réaction est adaptée ?","Conserver les messages et se rapprocher de la police ou de la gendarmerie.",["Répondre par des menaces plus graves.","Publier son adresse pour rencontrer l’auteur.","Diffuser les coordonnées de sa famille."],"Conserver les éléments aide à signaler les faits. La menace en ligne peut être sanctionnée."]
]);
add("sRepublic",[
 ["concours","Des personnes remplissent les mêmes conditions pour accéder à un concours public. Quel critère doit décider du résultat ?","Les résultats aux épreuves selon les règles annoncées.",["Leur préférence religieuse.","La commune où vivent leurs parents.","Leur appartenance à une association choisie par le jury."],"L’égalité d’accès aux emplois publics repose sur des critères liés aux aptitudes et aux règles du concours."],
 ["bibliotheque","Une bibliothèque municipale applique le même règlement à des habitants de convictions différentes. Quel principe cette pratique met-elle en œuvre ?","L’égalité de traitement dans un service public.",["L’obligation de penser de la même façon.","Le droit d’auteur.","Le secret de la correspondance."],"Le service est rendu de la même manière à des usagers dans une situation comparable."],
 ["nettoyage","Des habitants de plusieurs générations décident d’aider à nettoyer les abords d’un parc après une tempête. Quelle valeur illustre leur action ?","La fraternité",["La séparation des pouvoirs","Le suffrage universel","La confidentialité des soins"],"La fraternité se traduit ici par une entraide concrète au bénéfice de tous."]
]);
add("sRights",[
 ["embauche-sexe","Une offre indique que le poste d’accueil sera réservé à un homme parce que les femmes jugées moins disponibles. Quel droit est en jeu ?","Le droit de ne pas subir une discrimination liée au sexe.",["Le droit de voter à bulletin secret.","Le droit de choisir son médecin.","Le droit au respect de la correspondance."],"La disponibilité requise peut être appréciée selon les tâches, sans écarter une personne sur un stéréotype lié au sexe."],
 ["ecole-secret","Une personne demande à un agent de diffuser en ligne des renseignements personnels sur une autre famille. Que doit faire l’agent ?","Préserver la confidentialité de ces renseignements.",["Les publier si la demande vient d’un voisin.","Les mettre en ligne sans le prénom.","Les copier dans un groupe de discussion ouvert."],"Les renseignements personnels doivent être traités selon des règles de confidentialité et de protection."],
 ["debat-calme","Dans une réunion locale, une personne veut contester une décision municipale. Quel comportement respecte à la fois sa liberté et les droits des autres ?","Présenter ses arguments et respecter la parole des autres participants.",["Envoyer des menaces au personnel de la mairie.","Bloquer toute prise de parole contraire.","Diffuser l’adresse personnelle d’un élu pour lui faire peur."],"Il est possible de critiquer une décision. Les menaces et intimidations portent atteinte aux droits d’autrui."]
]);
