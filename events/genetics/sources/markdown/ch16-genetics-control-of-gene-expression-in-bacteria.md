# Chapter 16: Control of Gene Expression in Bacteria

Source: https://drive.google.com/file/d/1kz7JLjpQfe4dLlnKLN-FGE1GZ7O7BtBQ/view?usp=sharing

PDF pages: 503–534 (32 pages)

## CHAPTER. ~~ 16 

### Control of Gene Expression in Bacteria 

###### Operons and the Noisy Cell 

n 2011, geneticists from around the world celebrated the 50th anniversary of the operon. An operon is a group of genes that share a Common promoter and are transcribed as a unit, producing a single mRNA these proteins interact in some way; for example, the trp operon in the bacterium Escherichia coli encodes components of three-enzymes that work together to synthesize the amino acid tryptophan. Operons controhthe expression of genes such as these by regulating their transcription, Genes in bacteria and archaea are often organized into operons, but operons are much less common in eukaryotes. The operon was discovered through the elegant research of Francois Jacob and Jacques Monod; who worked at opposite ends of the attic floor of the Pasteur Institute in Paris. Jacob was studying bacteriophage 4, a virus that infects E. coli; Monod was analyzing the properties of 3-galactosidase, an enzyme E. coli uses to metabolize the sugar lactose. often regulated through operons, One summer evening in 1958, Jacob had a flash as units. Shown here is Escherichia of inspiration—he saw a connection between the intestinal tracts of mammals mammals research taking place at the two ends of the attic. Jacob recognized that the genes that induce phage reproduction were controlled in the same way as the genes that control production of 3-galactosidase in E. coli. This realization led to a successful collaboration between Jacob<sup>andMonod;together,they eventuallyuncovered</sup> the structure and function of the<sup>lac operon.In1965,they wereawardedtheNobelPrize</sup> in physiology or medicine, along with their collaborator, André Lwoff. Followifig Jacob and Monod’s discovery of the lac operon, other operons were discovered Despite extensive research on how operons work, much less was known about why operons exist: Why do prokaryotes have them while most eukaryotes don't? Why are some genes included in operons while others are not? These questions intrigued Oleg Igoshin, at Rice University, and Christian Ray, at the University of Texas MD Anderson Cancer Center. Igoshin and Ray are computational biologists, a new breed of scientists who use complex mathematics to study fundamental problems of biology. They took what might seem like an unlikely approach to the question of why operons exist. Instead of growing bacteria, inducing mutations, and examining DNA, they developed a series of mathematical models of gene networks that could be run on a computer. Using these models, they looked at how genes functioned when grouped into operons and when regulated separately. in bacteria, and a great deal of research focused on the mechanism of operon function. Igoshin and Ray knew that random fluctuations in the levels of transcription and translation occur naturally. Because of these fluctuations—noise in the system—the arnounts of different proteins can vary widely; thus, the amount of a protein produced might be more or less than is optimal for cell growth and survival. Igoshin and Ray 

The expression of genes in bacteria is often regulated through operons, groups of genes that are transcribed as units. Shown here is Escherichia coli, a common bacterium found in the intestinal tracts of mammals mammals 

###### 470 CHAPTER 16 

hypothesized that coordinating the transcription of several genes through an operon structure might reduce noise in the system and permit more finely tuned control over gene expression. 

To test their hypothesis, Igoshin and Ray ran computer models for six different types of interactions between the products of the types of genes that are potentially found in operons. Their models showed that for some types of protein interactions, grouping ' genes together in an operon decreases the biochemical noise. For other types of protein interactions, grouping the genes in operons actually increases the noise. Thus, the operon structure has the potential to increase or decrease noise depending on which genes are grouped together. 

Igoshin and Ray then examined genes that are actually found in operons in E. coli, and they discovered that operons containing genes whose interactions decrease noise were more common than expected on a random basis. Conversely, operons whose gene interactions increase noise were less common than expected. They concluded that operons have evolved as a way for the cell to couple transcription of multiple genes so as to reduce biochemical noise in the cell, allowing the cell to more finely tune the relative proportions of the proteins encoded by the operon. Igoshin and Ray speculated that operons are less common in eukaryotes because the larger volume of eukaryotic cells reduces the effect of random fluctuations and, perhaps, because eukaryotes have other mechanisms (such as changes in chromatin structure) to couple the transcription of multiple genes. 

THINK-PAIR-SHARE in part, because they worked on the same floor of the Pasteur Institute. m Francois Jacob and Jacques Monod began their successful collaboration, In today’s technology-filled world, where people can easily communicate by email and videoconferencing, is physical proximity still of any value in collaborating in research? Why or why not? = What other mechanisms, in addition to operons, might allow groups of genes to be regulated together? 

his chapter is the first of two chapters about _ gene and regulatory elements. We then examine the structure and function of operons, and we consider gene regulation in studied by Jacob and Monod. Finally, we discuss several types of bacterial gene regulation that are facilitated by RNA molecules. In Chapter 17, we will discuss mechanisms of regulation, the mechanisms and systems that control the expression of genes. In this chapter, we consider systems of gene regulation inbacteria. We begin by considering the necessity for gene regulation, the levels at which gene expression is controlled, and the difference between genes some specific examples of operons, including the lac operon gene regulation in eukaryotic genomes. THINK-PAIR-SHARE Question 1 g°$ 

###### Expression Is Critical for All Organisms 16.1 The Regulation of Gene 

A major theme of molecular genetics is the central dogma, which states that genetic information flows from DNA to RNA to proteins (see Figure 10.17a). Although the 

critical question: How is the flow of information along this central dogma provided a molecular basis for the connecmolecular pathway regulated? tion between genotype and phenotype, it failed to address a 

tine. Your eating habits completely determine the nutrients Consider E. coli, a bacterium that resides in your large intesavailable to this bacterium: it can neither seek out nourishment with an unfavorable environment. The bacterium makes up for its inability to alter the external environment by being internally flexible. For example, if glucose is present, E. coli uses it maltose, xylose, or any of a number of other sugars. When amino acids are available, E. coli uses them to synthesize proteins; if a particular amino acid is absent, E. coli produces the enzymes needed to synthesize that amino acid. Thus, E. coli price. Constantly producing all the enzymes necessary for every environmental condition would be energetically expensive. So how does E. coli maintain biochemical flexibility while optimizing energy efficiency? when nutrients are scarce nor move away when confronted to generate ATP; if there's no glucose, it uses lactose, arabinose, responds to environmental changes by rapidly altering its biochemistry. This biochemical flexibility, however, has a high 

Control of Gene Expression in Bacteria 471 

genetic information for synthesizing many proteins, but only a subset of that genetic information is expressed at any time. The answer is through gene regulation. Bacteria carry the When the environment changes, new genes are expressed, and proteins appropriate for the new environment are synthesized. For example, if a carbon source appears in the environment, genes encoding enzymes that take up and metabolize that carbon source are quickly transcribed and translated. When that carbon source disappears, the genes that encode those enzymes are shut off. 

shape and function, a nerve cell and a white blood cell still Multicellular eukaryotic organisms face a further chalcialized for particular tasks. The proteins produced by a nerve cell, for example, are quite different from those procarry the same genetic instructions. lenge. Individual cells in a multicellular organism are speduced by a white blood cell. But although they differ in 

A multicellular organism's challenge is to bring about the differentiation of cells that have a common set of genetic instructions (the process of development). This challenge is met through gene regulation: all of an organism's cells carry the same genetic information, but only a subset of genes are expressed in each cell type; genes needed for other cell types are not expressed! Gene regulation is therefore the key to both unicellular flexibility and multicellular specialization, and it is critical to the success of all living organisms. The mechanisms of gene regulation were first investigated in bacterial cells, in which the availability of mutants and the ease of laboratory manipulation made it possible to unravel these mechanisms. When the study of these mechanisms in eukaryotic cells began, eukaryotic gene regulation seemed very different from bacterial gene regulation. However, as more and more information has accumulated about gene regulation, a number of common themes have emerged. Today, many aspects of gene regulation in bacterial and eukaryotic cells are recognized to be similar. Before examining specific elements of bacterial gene regulation (in this chapter) and eukaryotic gene regulation (in Chapter 17), we briefly consider some themes of gene regulation common to all organisms. 

that affect gene expression,/ a structural role in the cell. On the other hand, the products of regulatory geneseither RNA or proteins—interact with other DNA sequences and affect the transcription or translation of those sequences. In many cases, the products of regulatory genes are DNA-binding proteins or RNA molecules 

Bacteria and eukaryotes use regulatory genes to control a few structural genes, particularly those that encode essenthe expression of many of their structural genes. However, tial cellular functions (often called housekeeping genes), are expressed continually and are therefore said to be constitutive. Constitutive genes are not regulated.) 

We will also encounter DNA sequences that are not transcribed at all but still play a role in regulating genes and other DNA sequences. These regulatory elements affect the expression of DNA sequences to which they are physically linked. Regulatory elements are common in both bacterial and eukaryotic cells, and much of gene regulation.in both types of organisms takes place through the action of proteins produced by regulatory genes that recognize and bind to ‘regulatory elements 

The regulation of gene expression can occur through processes that stimulate gene expression, termed positive control, or through processes that inhibit gene expression, termed negative control. Bacteria and eukaryotes use both positive and negative control mechanisms to regulate their genes. 

THINK-PAIR-SHARE Question 2 53 

Structural genes encode proteins, while regulatory elements are DNA sequences that are not transcribed but affect the expression of genes. Positive control mechanisms stimulate gene expression, whereas negative control mechanisms inhibit gene expression. CONCEPT CHECK 1 What is a constitutive gene? 

###### Levels of Gene Regulation 

turning genes on and off in response to environmental In bacteria, gene regulation maintains internal flexibility, changes. In multicellular eukaryotic organisms, gene regulation also brings about cell differentiation. 

###### Genes and Regulatory Elements 

In considering gene regulation in both bacteria and eukaryotes, we must distinguish between the DNA sequences that are transcribed and the DNA sequences that regulate the teins that are used in metabolism or biosynthesis or that play expression of other sequences. Structural genes encode pro- 

In both bacteria and eukaryotes, genes can be regulated at a number of levels along the pathway of information flow from genotype to phenotype (Figure 16.1). “First) genes can be regulated through the alteration of DNA or chromatin structure; this type of gene regulation takes place primarily in eukaryotes. Modifications to DNA or its packaging can help determine which sequences are available for transcription or the rate at which sequences are transcribed. DNA methylation and changes in chromatin structure are two processes that play a pivotal role in gene regulation. A second point at which a gene can be regulated is at the level of transcription. For the sake of cellular economy, 



<!-- Start of picture text -->
472  CHAPTER  16<br><!-- End of picture text -->



<!-- Start of picture text -->
Compact  DNA  Levels  of gene  control<br>(2233552  2348 &<br>Alteration  of structure<br>Relaxed  DNA  ay<br>;  e  a  Ag  st<br>A  a Se  s¢  a  &  %§  a  oe:<br>Viewers  47<br>%  @  3  y<br>Transcription<br>Pre-mRNA<br>mRNA  processing<br>Processed  mRNA<br>ECS  2ae  Reseed  eae:  AAAAA<br>mRNA  stability<br>Translation<br>Protein<br>(inactive)<br>Posttranslational  modification<br>;  J<br>Modified  protein  a<br>(active  and  |<br>stable)  oe  Wee<br>v<br><!-- End of picture text -->

16.1 Gene expression can be controlled at multiple levels. 

limiting the production of a protein early in the process regulation in both bacterial and eukaryotic cells. makes sense, and transcription is an important point of gene is translated: a 5’ cap is added, the 3’ end is cleaved and polyadenylated, and introns are removed (see Chapter 14). These produced, as well as mRNA stability. There is growing evicells operate at the level of mRNA processing. In prokaryotes, A thirdkpotential point of gene regulation is mRNA processing. Eukaryotic mRNA is extensively modified before it modifications determine the movement of the mRNA into the cytoplasm, whether the mRNA can be translated, the rate of translation, and the amino acid sequence of the protein dence that a number of regulatory mechanisms in eukaryotic control of gene expression occurs primarily at other points. in which these types of mRNA processing are largely absent, Afourth> point for the control of gene expression is the regulation of mRNA stability, The amount of 

protein produced depends not only on the amount of mRNA synthesizedsbut also on the rate at which the mRNA is degraded. ; A €ftippoint of gene regulation is at the level of translation, a complex process requiring a large number of enzymes, protein factors, and RNA molecules (see Chapter 15). All of these factors, as well as the availability of amino acids, affect the rate at which proteins are produced and therefore provide points at which gene expression can be controlled. Translation can also be affected by sequences in mRNA, such as those in the 5’ and 3’ untranslated regions. 

Finally, many proteins are modified after translation (see Chapter 15), and these modifications affect protein stability and whether the proteins become active; therefore, genes can be regulated through processes that affect posttranslational modification, Gene expression can be affected by regulatory activities at any or all of these points. 

Gene expression can be controlled at any of a number of levels along the molecular pathway from DNA to protein, including DNA or chromatin structure, transcription, mRNA processing, MRNA stability, translation, and posttranslational modification. 

###### ~ CONCEPT CHECK 2 

Why is transcription a particularly important level of gene regulation in both bacteria and eukaryotes? 

###### DNA-Binding Proteins 

Much of gene regulation in bacteria and eukaryotes is accomplished by<proteiny that bind to sequences DNA and affect their expression. These regulatory proteins generally have discrete functional parts—called domains, typically consisting of 60 to 90 amino acids—that are responsible for binding to DNA. Within a domain, only a few aminoacids actually make contact with the DNA. These amino acids (most commonly asparagine, glutamine, glycine, lysine, and arginine) often form hydrogen bonds with the bases or interact with the sugar-phosphate backbone of the DNA. Many DNA-binding proteins have additional domains that can bind other molecules, such as other regulatory proteins. By physically attaching to DNA, these proteins can affect the expression of a gene. Most DNA-binding proteins bind dynamically, which means that they transiently bind and unbind DNA and other regulatory proteins. Thus, although they may spend most of their time bound to DNA, they are never permanently attached. This dynamic nature means that other molecules can compete with DNA-binding proteins for regulatory sites on the DNA. called motifs, found within the binding domain. Motifs are DNA-binding proteins can be grouped into several distinct types on the basis of characteristic structures, 



<!-- Start of picture text -->
Control  of Gene  Expression  in Bacteria  473<br><!-- End of picture text -->



<!-- Start of picture text -->
Helix  Turn  Helix<br>Leucine<br>F<br>¢f<br>*<br>q<br>s<br>ys  g  4 4@<br>DNA-  Turn  Dimer-<br>binding  helix  binding  helix  Finger  Zinc  ions  tenet 4<br>(a)  Helix-turn-helix  (b)  Zinc  fingers  (c)  Leucine  zipper<br><!-- End of picture text -->

16.2 DNA-binding proteins can be grouped into several types on the basis of characteristic structures, or motifs. 

‘Simple structures such as alpha helices, that can fit into the major groove of the DNA double helix. For example, the helix-turn-helix motif notif (Figure 16.2a), consisting of two alpha helices connected by a turn, is\ Scommon)in bacterial regulatory proteins. The zinc- finger motif n (Figure 16.2b), shared by many eukaryotic regulatory proteins, consists of a loop of amino acids containing a zinc ion. The leucine zipper (Figure 16.2c) is another motif found in a variety of eukaryotic DNA-binding proteins. These common DNA-binding motifs and others are summarized in Table 16.1. 

Regulatory proteins that bind DNA have common motifs that interact with the double-helical structure of DNA. WY CONCEPT CHECK 3 

How do amino acids in DNA-binding proteins interact with DNA? 

a. By forming covalent bonds with DNA bases 5, >By forming hydrogen bonds with DNA bases c. By forming covalent bonds with DNA sugars 

###### 16.2 Transcription in Bacterial Cells Is Regulated by Operons 

A significant difference between bacterial and eukaryotic gene control lies in the organization of functionally related genes. As we saw in the introduction to this chapter, many genes are often transcribed together into a single mRNA molecule. A group of bacterial structural genes that are transcribed together, along with their promoter and additional sequences that control their transcription, is called an operon. The operon regulates the expression of the structural genes by controlling transcription, which, in bacteria, is usually the most important level of gene regulation. 

###### Operon Structure 

The organization of a typical operon is illustrated in Figure 16.3. At one end of the operon is a set of structural genes, shown in Figure 16.3 as gene a, gene b, and gene c. These structural genes are transcribed into a single mRNA, which is translated to produce enzymes A, B, and C. These 

###### TABLE 16.1 

###### Common DNA-binding motifs 

|Motif|Location|Characteristics|BindingSiteinDNA<br>|
|---|---|---|---|
|Helix-turn-helix|Bacterialregulatoryproteins;related<br>motifsineukaryoticproteins|Twoaiphahelices|Majorgroove<br>|
|Zincfinger|Eukaryoticregulatoryandother<br>proteins|Loopofaminoacidswithzincatbase|Majorgroove<br>|
|Steroidreceptor|Eukaryoticproteins|Twoperpendicularalphaheliceswith<br>zincsurroundedbyfourcysteines|MajorgrooveandDNA<br>backbone<br>|
|Leucinezipper|Eukaryotic<sup>transcriptionfactors</sup>|Helixofleucineandabasicarm;two<br>leucinesinterdigitate|Twoadjacentmajorgrooves<br>|
|Helix-loop-helix|Eukaryoticproteins|Twoalphahelicesseparatedbyaloop<br>ofaminoacids|Majorgroove|
|Homeodomain|Eukaryoticregulatoryproteins|Threealphahelices|Majorgroove|



###### 474 CHAPTER 16 



<!-- Start of picture text -->
oO  An  operon  is a  group  of structural  genes  |  Operon<br>plus  sequences  that  control  transcription.  |<br>te  Structural  genes<br>promoter  Regulator  Res 4  oS  = Operators  ee »  oem (i<br>wa  |  on  ;  Ty  |<br>ZA  Transcription  |  ...that  may  bind  to  the  a<br>Be. A separate  regulator area  ~  s  operator pe  site t  to  regulate<br>me  — own  the  transcription  of MRNA.  |<br>promoter—encodes  |  MRNA  sees  mRNA  =  a<br>a  regulator  protein...<br>aLewi  © =<br>Translation”<br>Translation  |<br>Regulator  Proteins  (enzymes) =<br>protein  3<br>ga  The  products  of mRNA<br>|  catalyze  reactions  in  a<br>|  biochemical  pathway.<br>Biochemical  pathway  @——§§  — —> + 4  ><br>16.3  An  operon  is a  single  transcription  unit  that  includes  a  series  Precursor  Intermediate  Product<br>of structural  genes,  a  promoter,  and  an  operator.  x  products  7<br>enzymes  carry out a series  of biochemical  reactions  that  con-  Negative  and  Positive  Control:<br>vert  precursor  molecule  X into  product  Y. The  transcription<br>Inducible  and  Repressible  Operons<br>of structural  genes  a,  b, and  c is under  the  control  of a single<br>promoter,  which  lies upstream  of the  first  structural  gene.  There  are  two  types  of transcriptional  control:  negative<br>RNA  polymerase  binds  to  the  promoter  and  then  moves  control,  in which  a regulatory protein is a represser,  binding<br>downstream,  transcribing  the  structural  genes.  to DNA  and  inhibiting  transcription;  and positive control,  in<br>A  g@gulator  gen@helps  control  the  expression  of the  which  a  regulatory  protein  is an  activator,  stimulating  tran-<br>structural  genes  of the  operon  by increasing  or  decreasing  scription.  Operons  can  also  be either  inducible  or  repressi-<br>their  transcription.  Although  it affects  operon  function,  the  ble.\Inducible  operons are those  in  which  transcription  is<br>regulator  gene  is not  considered  part  of the  operon.  The  reg-  normally off (not  taking  place);  something  must  happen  to<br>ulator  gene  has  its  own  promoter  and  is  transcribed  into  a  induce  transcription,  or  turn  it on.  Repressible  operons  are<br>short  mRNA,  which  is translated  into  a  small  protein.  This  those  in which  transcription  is normally on (taking  place);<br>regulator  protein  can  bind  to  a region  of the  operon  called  the  something  must  happen  to  repress  transcription,  or  turn  it<br>operator  and  affect  whether  transcription  can  take  place.  The  off.  In  the  next  few  sections,  we  will  consider  several  varie-<br>operator usually overlaps  the 3’ end  of the promoter  and  some-  ties  of these  basic  control  mechanisms.<br>times  the 5’ end of the  first structural  gene  (see Figure  16.3).<br><!-- End of picture text -->

CONCEPT CHECK 4 Functionally related genes in bacterial cells are frequently clustered together in a single transcription unit termed an a promoter for those structural genes, and an operator to operon. A typical operon includes several structural genes, which the product of a regulator gene binds. the inducer (precursor V in Figure 16.4b) alters the NEGATIVE INDUCIBLE OPERONS The regulator gene for a negative inducible operon encodes an active repressor protein that readily binds to the operator (Figure 16.4a). Because the operator site overlaps the promoter site, the binding of this transcription to take place, something must happen to prevent the binding of the repressor to the operator. This type of system is said to be inducible because transcription is norWhat is the difference between a structural gene and a regulator gene? a. Transcription of a negative inducible operon is turned on aren't. to the repressor protein (Figure 16.4b). Regulatory proteins binding of Proteins such as this repressor, which change shape upon binding to another molecule, are called allosteric proteins. protein to the operator physically blocks the binding of RNA polymerase to the promoter and prevents transcription. For mally off (inhibited) and must be turned on (induced). 2< Structural genes are transcribed into mRNA, but regulator genes when a small molecule called an inducer is present and binds frequently have fwo binding sifétone that binds to DNA and another that binds ta small molecule such as an inducer. The shape of the repressor, preventing it from binding to DNA. simple structures. c. b. Structural genes have complex structures: regulator genes have Structural genes encode proteins that function in the structure of the cell; regulator genes carry out metabolic reactions d. Structural genes encode proteins used in metabolism or biosynthesis or cell structure; regulator genes control the transcription of structural genes. 



<!-- Start of picture text -->
Control  of Gene  Expression  in Bacteria  475<br><!-- End of picture text -->



<!-- Start of picture text -->
RNA<br>(¢<Vi  No  inducer  present  polymerase<br>Structural  genes<br>See PromoterRegulatoronn  77Operator—-  —  a  ee<br>Transcription  ‘No transcription,<br>_and translation |<br>The  regulator  protein  is a  repressor<br>Active  |  that  binds  to the  operator  and  prevents<br>regulator  gS  transcription  of the  structural  genes.<br>protein<br>RNA<br>polymerase<br>(to)  inducer  present<br>Precursor  V<br>acting  as<br>bench bl  inducer Fe<br>-  Transcription  |<br>and hae translation<br>regulator Active  & 3 meer  al<br>protein  When  the  inducer  is present,  it binds<br>to the  regulator,  thereby  making  the<br>regulator  unable  to  bind  to the<br>operator.  Transcription  takes  place.<br>Biochemical  pathway  @ —->  §§——> A ——><br>Precursor  Intermediate  Product<br>16.4  Some  operons  are  inducible.  Vv  products  W<br>When  the inducer  is absent,  the repressor  binds  to the oper-  The  regulator  protein  that  acts  on  this  type  of operon  is also<br>ator,  the  structural  genes  are  not  transcribed,  and  enzymes  a  repressor, but it is synthesized  in an  inactive  form  that<br>D, E, and  F (which  metabolize  precursor  V) are  not  synthe-  cannot  by itself bind  to  the  operator.  Because  no  repressor<br>sized  (see Figure  16.4a).  This  mechanism  is an  adaptive  one:  is bound  to  the  operator,  RNA  polymerase  readily binds  to<br>because  no  precursor V is present,  synthesis  of the  enzymes  the promoter,  and  transcription  of the structural  genes  takes<br>would  be wasteful  because  they would  have  no  substrate  to  place  (Figure  16.5a).<br>metabolize.  As  soon  as  precursor  V becomes  available,  some  To turn transcription  off,  something  must  happen  to<br>of it binds  to  the  repressor,  rendering  the  repressor  inactive  make repressor-active..When the  a  small  molecule  called  a<br>and  unable  to bind  to the  operator.  RNA  polymerase  can  now  (corepressor%is  present,  it binds  to  the  repressor  and  makes<br>bind  to the promoter  and  transcribe  the  structural  genes.  The<br>resulting  mRNA  is  then  translated  into  enzymes  D, E, and  F,<br>which  convert  substrate  V into  product  W  (see Figure  16.4b).<br>So,  an  operon  with  negative  inducible  control  regulates  the<br>synthesis  of the enzymes  economically:  the enzymes  are syn-<br>thesized  only when  their  substrate  (V) is available.<br>trated  (see  Figure  16.5a),  the  product  (U)  of the  metabolic<br>reaction  controlled  by the  operon  is  the  corepressor.  As<br>long as  the  level  of product U is high,  it is available  to  bind<br>it capable of binding to the operator./In  the  example  illus-<br>to  the  repressor  and  activate  it, preventing  transcription<br>(Figure  16.5b).  With  the  operon  repressed,  enzymes  G, H,<br>and I are  not  synthesized,  and  no  more U is produced  from<br>precursor  T. However,  when  all of product  U is used  up, the<br>repressor  is  no  longer  activated  by product  U and  cannot<br>bind  to the operator.  The  inactivation  of the repressor  allows<br>the  transcription  of the  structural  genes  and  the  synthesis<br>of enzymes  G, H, and  I, resulting  in the  conversion  of pre-<br>operons  are  economical:  the  proteins  they encode  are  syn-<br>thesized  only as  needed.<br>cursor  T into  product  U. Like  inducible  operons,  repressible<br>degradative  processes—proteins  that break  down  molecules.<br>because  the  proteins  are  not  needed  unless  the  substrate<br>(which  is broken  down  by the proteins)  is present.<br>Inducible  operons  usually  control  proteins  that  carry  out<br>For  these  types  of proteins,  inducible  control  makes  sense<br>Negative  inducible  operon<br>NEGATIVE  REPRESSIBLE  OPERONS  Some  operons  with<br>negative  control  are  repressible,  meaning  that  transcription<br>normally  takes  place and  must  be turned  off,  or  repressed.<br><!-- End of picture text -->



<!-- Start of picture text -->
476  CHAPTER  16<br><!-- End of picture text -->



<!-- Start of picture text -->
Negative  repressible  operon  ,<br>RNA<br>polymerase  \  Structural  genes<br>greys  ay  \  i/  .  ;<br>~  eye.  Geneh  SEI  88<br>7  af  a  ~<br>ed  oe<br>| Transcription  —  ~  Transcri ption  ©<br>_and  translation  and  translation<br>Wi  sh<br>The  regulator  protein  is an  Transcription  of<br>Inactive  regulator  inactive  repressor,  unable  |  the  structural  genes<br>protein  (repressor)  to  bind  to  the  operator.  | therefore  takes  place.<br>Enzymes  GC<br>;<br>Precursor  Intermediate  Product  U<br>af  products  (corepressor)<br>\<br>RNA  Levels  of product  |<br>(Us  Product  U present  polymerase  _  |  U build  up.<br>Product  U<br>\<br>aoe  —  eater<br>| Transcription  —  No  transcription<br>_and  translation<br>iy  |  )<br>|<br>\<br>Inactive  regulator  ...and  thus  preventing )<br>protein  (repressor)  regulator  protein,...  | to  bind  to  the  operator...  transcription.<br>Biochemical  pathway  @——>  a--  a---<br>—_—  q Product  U binds  to  the  | S| ...making  it active  and  able<br>CUM  No product U present<br><!-- End of picture text -->

16.5 Some operons are repressible. 

> TRY PROBLEM 12 makes sense because the product produced by the proteins mally on and are turned off only when there are adequate Repressible operons usually control proteins that carry out the biosynthesis of molecules needed in the cell, such as amino acids. For these types of operons, repressible control is always needed by the cell. Thus, these operons are noramounts of the product already present. systems that we have just considered are forms of negative control, in which the regulator protein is a repressor. Note that both the inducible and the repressible operon 

POSITIVE CONTROL In positive transcriptional control, the regulatory protein involved is an activator>it binds to DNA (usually at a site other than the operator) and stimulates transcription. For example, in the case of the lac operon, the and increases catabolite activator protein (CAP) binds to the promoter the efficiency with which RNA polymerase can bind the promoter and transcribe the structural genes (as we'll see later in this section). 

There are two basic types of transcriptional control: neginducible: their transcription is normally off and must be ative and positive. In negative control, when a regulator protein (repressor) binds to DNA, transcription is inhibited; in positive control, when a regulator protein (activator) binds to DNA, transcription is stimulated. Some operons are turned on. Other operons are repressible: their transcription is normally on and must be turned off. 

###### ~ CONCEPT CHECK 5 

an active repressor. b. an inactive activator. The regulator protein that acts on a negative repressible operon is synthesized as a. an active activator. © an inactive repressor. C. 

The Jac Operon of E. coli “operon model” for the genetic control of lactose metabFrancois Jacob and Jacques Monod first described the olism in E. coli in 1961 (see introduction to this chapter). 

THINK-PAIR-SHARE Question 3 > e am 

###### Control of Gene Expression in Bacteria 477 

Have you spotted the flaw in the explanation flaw in the explanation in the explanation the explanation explanation just given given for the induction of lac protein lac protein protein synthesis? You might recall that permease is required required to transport lactose into the cell. If the the lac operon operon is repressed repressed and no permease is being produced, being produced, produced, how does lactose get into into the cell to inactivate the repressor and turn on transcription? Furthermore, the inducer inducer is actu- actually allolactose, allolactose, which must be produced from lactose by G-galactosidase. If 3-galactosidase 3-galactosidase production is repressed, repressed, how can lactose metabolism be induced? induced? The answer is that repression never completely shuts completely shuts shuts down transcription of the the Jac operon. Even with an active repressor bound to the operator, there is a low level a low level low level level of tran- transcription, and a few molecules few molecules molecules of 3-galactosidase, 3-galactosidase, permease, and transacetylase are synthesized. When lactose appears in the medium, the permease that is present present transports a small small amount of lactose lactose into the cell. There, the few molecules molecules of REGULATION OF THE Jac OPERON The Jac operon of E. coli G-galactosidase that are present convert some of the lactose the lactose lactose is an example of a negative inducible operon. The enzymes into allolactose, which then induces transcription. G-galactosidase, permease, and transacetylase are encoded Several compounds related to allolactose allolactose can also bind to by adjacent structural genes in the Jac operon.(Figure 16.7a) the lac repressor repressor and induce transcription of the Jac operon. of the Jac operon. the Jac operon. Jac operon. operon. and have a common promoter (lJacP in Figure 16.7a). One such inducer is isopropylthiogalactoside isopropylthiogalactoside (IPTG). 3-Galactosidase is encoded by the JacZ gené, permease by Although IPTG inactivates the repressor and allows the the TacY gene, and transacetylase by the#acA gene. When transcription of lacZ, lacZ, lacY, and lacA, this inducer is not lactose is absent from the medium in which E. coli grows, metabolized by (-galactosidase; (-galactosidase; for this reason, IPTG is few molecules of each protein are produced. If lactose is often used in research to examine the effects of induction induction added to the medium and glucose is absent, the rate of synindependent of metabolism. metabolism. thesis of all three proteins simultaneously increases about a thousandfold within 2 to 3 minutes. This boost in protein THINK-PAIR-SHARE Question 4 53 synthesis, which results from the simultaneous transcription of lacZ, lacY, and lacA,<sup>exemplifiescoordinateinduction,</sup> the simultaneous synthesis<sup>of severalproteinsstimulatedby</sup> The /ac operon of E. coli controls the transcription of three a specific molecule, the inducer,( Figure 16.7b). genes needed in lactose metabolism: the /acZ gene, which encodes (3-galactosidase; the lacY gene, which encodes lactose permease; and the /acA gene, which encodes thiogalactoside transacetylase. The /ac operon is a negative inducible operon: a regulator gene produces a repressor that binds to the operator and prevents the transcription of the structural genes. The presence of allolactose inactivates the repressor and allows the transcription of the /ac operon. ~Y CONCEPT CHECK 6 In the presence of allolactose, the /ac repressor a. binds to the operator. b. binds to the promoter. ¢.) cannot bind to the operator. d. binds to the regulator gene. (Figure 16.8). its own promoter (P;). The Jacl gene is transcribed into a sor consists of four identical polypeptides and has two Although lactose might appear to be the inducer in this case, allolactose is actually responsible _tion, Upstream of lacP is a regulator gene, lacI, which has short mRNA that is translated into a repressor. The represtypes of binding sites; one type of site binds to allolactose and the other binds to DNA. In the absence of lactose (and, therefore, allolactose), the repressor binds to the lac operator lacO)(see Figure 16.7a). Jacob and Monod mapped the operator to a position adjacent to the lacZ gene; nucleotide sequencing has demonstrated that the opetator actually overlaps the 3’ end of the promoter and the 5-end of lacZ for inducLACTOSE METABOLISM Lactose is a major carbohydrate found in milk; it can be metabolized by E. coli bacteria that must then break it into glucose and galactose, a reaction catalyzed by the enzyme 3-galactosidase. This enzyme can an important role in regulating lactose metabolism. A third reside in the mammalian gut. Lactose does not easily diffuse across the E. coli cell membrane and must be actively transported into the cell by the protein Yactose permeasé also convert lactose into @llolactosé, a compound that plays enzyme, thiogalactoside transacetylase, is also produced by the lac operon, but its function in lactose metabolism isn’t clear. One possible function is detoxification, preventing the accumulation of thiogalactosides that are transported into the cell along with lactose by permease. (Figure 16.6). To use lactose as an energy source, E. coli into allolactose, which binds to the repressor and causes the repressor to be released from the operator. RNA polymerase then binds to the promoter and moves down the DNA molecule, transcribing the structural gene3. In the presence of RNA polymerase is no longer blocked, the transcription of lacZ, lacY, and lacA takes place, and the lac proteins are produced. When the repressor is bound to the operator, the binding of RNA polymerase is blocked, and transcription is prevented. When lactose is present, some of it is converted lactose, then, the repressor is inactivated, the binding of Their work, and subsequent research on the genetics of lactose metabolism, established the operon as the basic unit of transcriptional control in bacteria. Despite the fact that at otide sequences, Jacob and Monod deduced the structure of the operon genetically by analyzing the interactions of mutations that interfered with the normal regulation of lactose metabolism. We examine the effects of some of these metabolism. ; the time, no methods were available for determining nuclemutations after seeing how the /ac operon regulates lactose 

Have you spotted the flaw in the explanation flaw in the explanation in the explanation the explanation explanation just given given for the induction of lac protein lac protein protein synthesis? You might recall that permease is required required to transport lactose into the cell. If the the lac operon operon is repressed repressed and no permease is being produced, being produced, produced, how does lactose get into into the cell to inactivate the repressor and turn on transcription? Furthermore, the inducer inducer is actu- actually allolactose, allolactose, which must be produced from lactose by G-galactosidase. If 3-galactosidase 3-galactosidase production is repressed, repressed, how can lactose metabolism be induced? induced? The answer is that repression never completely shuts completely shuts shuts down transcription of the the Jac operon. Even with an active repressor bound to the operator, there is a low level a low level low level level of tran- transcription, and a few molecules few molecules molecules of 3-galactosidase, 3-galactosidase, permease, and transacetylase are synthesized. When lactose appears in the medium, the permease that is present present transports a small small amount of lactose lactose into the cell. There, the few molecules molecules of G-galactosidase that are present convert some of the lactose the lactose lactose into allolactose, which then induces transcription. Several compounds related to allolactose allolactose can also bind to the lac repressor repressor and induce transcription of the Jac operon. of the Jac operon. the Jac operon. Jac operon. operon. One such inducer is isopropylthiogalactoside isopropylthiogalactoside (IPTG). Although IPTG inactivates the repressor and allows the transcription of lacZ, lacZ, lacY, and lacA, this inducer is not metabolized by (-galactosidase; (-galactosidase; for this reason, IPTG is often used in research to examine the effects of induction induction independent of metabolism. metabolism. 



<!-- Start of picture text -->
478  CHAPTER  16<br><!-- End of picture text -->



<!-- Start of picture text -->
:  e  Extracellular<br>Permease  actively  yo ae  enn<br>transports  lactose<br>into  the  cell,...  Permease  Cell  membrane<br>...whefe.the  enzyme  ;<br>B-galactosidase  breaks  it<br>into  galactose  and  glucose.<br>s  S  -Galactosidase<br>Lactose<br>-Galactosidase  |  ;  z<br>alcoirenvede  $-Galactosidase  Mean ri &<br>ee into  the  d  :  Galactose  Glucose<br>related  compoun  °,<br>allolactose...  ow<br>-Galactosidase<br>Allolactose  B<br>16.6  Lactose,  a  major  carbohydrate  S  cidd  Gomeet  oe<br>found  in milk,  consists  of two  ij  clatomeielas<br>six-carbon  sugars  linked  together.<br>Operon<br>The  lac  operon<br>(—ym  Absence  of  lactose  Regulator  polymerase  operat  Structural  genes<br>gene  (lac!)  ~—  ‘JacZ  lacY  lacA<br>2. Saas 7<br>Transcription<br>-and translation<br>In the  absence  of lactose,  the  regulator<br>Active  regulator  |<br>protein  (a repressor)  binds  to  the<br>protein  (repressor)<br>operator  and  inhibits  transcription.<br>J<br>lacO<br>RNA  Operator Rererns<br>‘(:)  Presence  of  lactose  polymerase.  =,<br>Transcription<br>and translation<br>Active  regulator  ...which  then  binds  The  regulator  ...and  the  structural<br>protein  to  the  regulator  protein,  protein  cannot  bind  genes  are  transcribed<br>making  the  protein  inactive.  to  the  operator,...  and  translated.<br>Inactive  regulator<br>Allolactose<br>& Glucose<br>When  lactose  is present,  some  of<br>e<br>it is converted  into  allolactose,...  *-Galactosidaze  Lactose  ca Galactose<br>£-Galactosidase  Permease  Transacetylase<br>Enzymes  GD<br>protein  (repressor)<br>Eb  ea<br><!-- End of picture text -->



<!-- Start of picture text -->
16.7  The  /ac operon  regulates  lactose  metabolism.<br><!-- End of picture text -->

###### Control of Gene Expression in Bacteria 479 



<!-- Start of picture text -->
lacZ  gene<br>lacP  (promoter)  y  _—_—  =,<br>TTAG  CEETATGOETCCGGCTESTATGTT GGT AATTGTGAGCGGATAACAATTTCAC GGT AATTGTGAGCGGATAACAATTTCAC AATTGTGAGCGGATAACAATTTCAC  tS  3°<br>—-10  region  Transcription  Operator  bound<br>-35  region<br>(consensus  (consensus  start  site  by lac  repressor<br>sequence)  sequence)<br><!-- End of picture text -->

# = Ee TTAG CEETATGOETCCGGCTESTATGTT GGT AATTGTGAGCGGATAACAATTTCAC GGT AATTGTGAGCGGATAACAATTTCAC AATTGTGAGCGGATAACAATTTCAC 

the 5’ end of the first structural gene. 16.8 In the /ac operon, the operator overlaps the 3’ end of promoter and 

###### lac Mutations 

Jacob and Monod worked out the structure and function of the lac operon by analyzing mutations that affected lactose metabolism. To help define the roles of the different components of the operon, they used partial-diploid strains of E. coli. The cells of these strains possessed two different DNA molecules: the full bacterial chromosome and an extra piece of DNA. Jacob and Monod created these strains by allowing conjugation to take place between two bacteria. In conjugation, a small circular piece of DNA (the F plasmid) is transferred from one bacterium to another (see Chapter 9). The F plasmid used by Jacob and Monod contained the lac operon, so the recipient bacterium became partly diploid, possessing two copies of the Jac operon. By using different combinations of mutations on the bacterial and plasmid DNA, Jacob and Monod determined that some parts of the lac operon are cis acting (able to control the expression of genes only on the same piece of DNA), whereas other parts are trans acting.(able to control the expression of genes on other DNA molecules). 

oy 

sTRUCTURAL-GENE MUTATIONS Jacob and Monod first discovered some mutant strains that had lost the ability to synthesize either 3-galactosidase or permease. (They did not study in detail the effects<sup>of mutationsonthetransacetylase</sup> enzyme, so transacetylase<sup>willnotbe consideredhere.)The</sup> mutations in those<sup>mutantstrainsmappedtothelacZor</sup> lacY structural genes<sup>andalteredtheaminoacidsequences</sup> of the proteins encoded<sup>by thegenes.Thesemutations</sup> clearly affected the<sup>structureof theproteinsbutnotthereg-</sup> ulation of their synthesis. Through the use of partial diploids, Jacob and Monod product of the gene in which the mutation occurred. Parproducing @-galactosidase and permease in the presence were able to establish that mutations of the lacZ and lacY genes were Gndependent\and usually affected only the tial diploids with lacZ* lacY~ on the bacterial chromosome and lacZ~ lacY* on the plasmid functioned normally, of lactose. (The genotype of a partial diploid is written by 

separating the genes on each DNA molecule with a slash: lacZ* lacY/lacZ~ lacY*.) In these partial diploids, a _single functional 6-galactosidase gene (lacZ* ) was sufficient to produce (-galactosidase; whether the functional G-galactosidase gene was coupled to a functional (lacY~ ) or a defective (lacY ) permease gene made no difference. The -Same was true of the lacY~ gene. i (Ze tnroeete MUTATIONS Jacob and Monod also isolated mutations that affected the regulation.of protein proboth (6-galactosidase and permease because the genes for both proteins are in the same operon and are regulated coordinately by the Jac repressor protein. 

Some of these mutations were constitutive, causing the lac proteins to be produced all the time, whether lactose was present or not. Such mutations in the regulator gene were designated acl) The construction of partial diploids demonstrated that a lacI* gene is dominant over a lacI~ gene: a single copy of lacI* (genotype lacI™ /lacI”) was sufficient to bring about normal regulation of protein production. Furthermore, lacI* restored normal control to an operon even if the operon was located on a different DNA molecule, showing that lacI* can be trans acting. A partial diploid with genotype lacI* lacZ /lacI” lacZ* functioned normally, synthesizing G-galactosidase only when lactose was present (Figure 16.9). In this strain, the Jacl” gene on the bacterial chromosome was functional, but the lacZ” gene was defective; on the plasmid, the lacI” gene was defective, but the lacZ* gene was functional. The fact that a lacI~ gene could regulate a lacZ gene located on a different DNA molecule indicated to Jacob and Monod that the lacI~ gene product was able to operate on either the plasmid or the chromosome. 

Some lacI mutations isolated by Jacob and Monod prevented transcription from taking place even in the presence of lactose. These mutations were referred to as superrepressors (lacI”) because they produced defective repressor proteins that could not be inactivated by an inducer. A lacI* mutation<sup>producedarepressorwithan</sup> 



<!-- Start of picture text -->
480  CHAPTER  16<br><!-- End of picture text -->



<!-- Start of picture text -->
RNA<br>polymerase  _<br>Active  @<br>repressor  ee  ‘Transcription<br>The  /ac/*  gene  is trans  dominant:  inhibited<br>Mutant  ¢  the  repressor  produced  by /ac/*<br>repressor  can  bind  to  both  operators  and<br>4  repress  transcription  in the  €<br>absence  of lactose.  PERS  LDA ST ee EERE AE aes<br>(b)  When  lactose  is present,  it<br>inactivates  the  repressor,  and<br>functional  B-galactosidase  is<br>produced  from  the  /acZ+  gene.  4<br>eS<br>Hae  ff  Transcription<br>Active  éo  and  translation<br>repressor  ©  ;  5  )  e<br>Mutant  ¢  Inactive  eg Nonfunctional<br>repressor  \  repressor  #-galactosidase<br>Transcription  .<br>and  translation<br>lactose  because  the  /ac/ gene  is trans  dominant.  OO)  f-Galactosidase<br>RNA<br>polymerase  |<br>The lacl>  gene  produces<br>a  superrepressor  that<br>t  pee  does  not  bind  lactose.<br>Super-  ~  awe.<br>repressor  \\<br>Active  as  i  RNA<br>repressor  polymerase  _<br>@  Inactive<br>16.9  The  p partial  diploid p  laci*  lac2~/lacl~  lacZ*  produces  3-galactosidase g  only  in the  presence  of<br>transcription  of the the  lac  genes.  Superrepressor  mutations<br>altered_inducer-binding  site;  consequently,  the  inducer<br>wasunable)to  bind  to  the  repressor,  and  the  repres-<br>sor  was  always  able  to  attach  to  the  operator  and  prevent<br>were  dominant  over  lacI*;  partial  diploids  with  genotype<br>lacI®  lacZ*  lacY*/lacI*  lacZ*  lacY*  were  unable  to  synthe-<br>size  either  3-galactosidase  or  permease,  whether  or  not  lac-<br>tose  was  present  (Figure  16.10).<br>\  TRIOS  BE  As  lacO*  lacZ ——<br>:  —  Lactose  repressor  io  RET  ANE<br>16.10  The  partial  diploid  lacl’  lacZ*/lacl*  lacZ*  fails  to  produce  /3-galactosidase  in the  presence<br>and  absence  of lactose  because  the  /ach  gene  encodes  a  superrepressor.<br>the  superrepressor  binds  both<br>operators  and  prevents  tran-<br>scription  in the  presence  and<br>The  /aci*  gene  is trans  dominant:<br>absence  of lactose.<br><!-- End of picture text -->

transcription of the the lac genes. Superrepressor mutations altered_inducer-binding site; consequently, the inducer wasunable)to bind to the repressor, and the repressor was always able to attach to the operator and prevent 

Control of Gene Expression in Bacteria 



<!-- Start of picture text -->
481<br><!-- End of picture text -->

synthesis of 3-galactosidase, indicating that lacO‘ is dominant over lacO™. Be erenkich MUTATIONS Jacob and Monod mapped another class of constitutive mutations to a site adjacent to lacZ. These mutations occurred at the operator and were referred to as lacOS (O stands for “operator” and c—for “constitutive”). The lacO‘ mutations altered the sequence of DNA at the operator so that the repressor protein was no to bind.to it. A partial diploid with genotype lacI™ lacO* lacZ* /lacI* lacO* lacZ* exhibited constitutive longer able 

DNA molecule. For example, a partial diploid with genotype lacI* lacO* lacZ~/lacI* lacO* lacZ+ was constiloid with genotype lacI* lacO* lacZ* /lacI*+ lacO‘ lacZ~ tose (Figure 16.11b). In the constitutive partial diploid lacO gene is cis acting, affecting only genes on the same tutive, producing (J-galactosidase in the presence or absence of lactose (Figure 16.11a), but a partial dipproduced (-galactosidase only in the presence of lac(lacI* lacO* lacZ” /lacI* lacO‘ lacZ*, see Figure 16.11a), Analysis of other partial diploids showed that the 



<!-- Start of picture text -->
(a)  Partial  diploid  laci*  lacO*  lacZ~/laci*  lacO‘  lacz*+*<br><!-- End of picture text -->



<!-- Start of picture text -->
Absence  of  lactose<br>\ x<br>n<br>Fi  lac0*  122<br>{  P<br>Active  e)  wail<br>repressor  w<br>t  x  aes<br>—=—  = tt >) lacO* ICO  7a Fo  aa<br>Transcription  |<br>and  translation<br>—<br>8-Galactosidase  (9)<br>Presence  of  lactose<br>eas oct  = Sees  Beets  /72-7)lacO*t  ‘lacZ  (fe<br>4<br>patton  s ae<br>'  )  -  Transcription<br>repressor pest  ee ae  ae  _and ie  translation ns  acs  acca<br>neste  \e  Nonfunctional<br>i  iad  ae  $-galactosidase<br>x  ap   scamerpaposise.Y<br>——E—  E37lacO 7  ) aa<br>_lirsedalaeests<br>—  Transcription  —<br>_and  translation:<br>B-Galactosidase  @)<br><!-- End of picture text -->



<!-- Start of picture text -->
(b)  Partial  diploid  lacl*  lacO*  lacZ*/laci*  lacO‘  lacz~<br><!-- End of picture text -->



<!-- Start of picture text -->
Absence  of  lactose<br>Active ry) heed  sere<br>repressor<br>comers  tree<br>"and translation<br>Re  Nonfunctional<br>B-galactosidase<br>Presence  of  lactose<br>acnarea<br>Lactose  ~<br>*  pre  ae | alee<br>—  \  ee  | Transcription<br>Gye  ce  and  translation.<br>repressor  @@  |  “and  trar  lations<br>Inactive  bi’  y<br>repressor  X  ©  B-Galactosidase<br>Ta  aye<br>xo: er  at eh  EAA<br>"Transcription  —<br>and translation |<br>Nonfunctional<br>$-galactosidase<br><!-- End of picture text -->

16.11 Mutations in /acO are constitutive and cis acting. (a) The partial diploid lacl* lacO* lacZ~/ (b) The partial diploid /aci* lacO* lacZ*/lacl* lacOS lacZ is inducible (produces (-galactosidase only when lacl* lacOS lacZ* is constitutive, producing -galactosidase in the presence and absence of lactose. lactose is present), demonstrating that the /acO gene is cis acting. 

###### 482 CHAPTER 16 

|TABLE16.2<br>Characterist|icsoflacoperon|mutations||
|---|---|---|---|
|Type|Location|Cis/Trans|Effect|
|Structural-genemutations|lacZ,lacY|AffectonlylacZorlacY|Alteraminoacidsequenceofproteinencoded<br>bygeneinwhichmutationoccurs|
|Regulator-genemutations|lacl|Trans|Affecttranscriptionofstructuralgenes|
|Operatormutations|lacO|Cis|Affecttranscriptionofstructuralgenes|
|Promotermutations|lacP|Cis|Affecttranscriptionofstructuralgenes|



the lacOS mutation and the functional lacZ* gene were present on the same DNA molecule, but in lacI* lacO* lacZ* /lacI* lacO‘ lacZ~ (see Figure 16.11b), the lacO‘ mutation and the functional lacZ* gene were on different molecules. Thus, the JacO mutation affects only genes to which it is physically connected, as is true of all operator mutations. Such mutations prevent the binding of a repressor “protein to the operator and thereby allow RNA polymerase to transcribe genes on the same DNA molecule. However, they cannot prevent a repressor from binding to normal operators on other DNA molecules. Watch Animation 16.1 to observe the effects of different combinations of lacI and JacO mutations on the expression of the lac operon. > TRY PROBLEM 23 

ROMOTER MUTATIONS Mutations affecting lactose metabolism have also been isolated at the promoter; these mutations, designated lacP , interfere with the binding of RNA polymerase to the promoter. Because this binding is essential for the transcription of the structural genes, E. coli strains with lacP” mutations don't produce lac proteins either in the presence or in the absence of lactose. Like operator mutations, JacP” mutations are cis acting and thus affect only genes on the same DNA molecule. The partial diploid lacI* lacP* lacZ* /lacI* lacP™ lacZ* exhibits: normal synthesis of 3-galactosidase, whereas lacI* lacP™ lacZ*/lacI* lacP* lacZ” fails to produce G-galactosidase whether or not lactose is present. The 

different types of mutations that occur in the lac operon are summarized in Table 16.2. 

WORKED PROBLEM ' 

Make a table and, for the E. coli strains with the following lac genotypes, use a plus sign (+) to indicate the synthesis of B-galactosidase and permease and a minus sign (—) to indicate no synthesis of those proteins when lactose is absent and when it is present. 

a. lacI* lacP* lacO™ lacZ* lacY~* 

b. lacI* lacP* lacO‘ lacZ~ lacy* 

c. lacIt lacP™ lacO™ lacZ* lacY~ 

d. lacI* lacP* lacO* lacZ~ lacY~/ lacI~ lacP* lacO* lacZ~* lacY* 

###### Solution Strategy 

problem? What information is required in your answer to the An indication of whether or not £-galactosidase and perlactose by placement of a plus sign (+) or mease are produced by each genotype in the presence and in the absence of a minus sign (—) for each protein and condition in the table. The genotype of each strain. What information is provided to solve the problem? 

###### Solution Steps 

||Lactoseabsent|Lactosepresent|
|---|---|---|
|Genotypeofstrain|(-Galactosidase<br>Permease|G3-GalactosidasePermease|
|a.lacI*lacP*lacO+lacZ*lacy+t|_<br>_|at<br>ar|
|b.lacI*lacP*lacO‘lacZ~lacY*||<br>|
|c.lacI*lacP~lacO*lacZ*lacY~|||
|d.lacI*lacP*lacO*lacZ~lacY~/<br>lacI~lacP*lacO*lacZ*+lacy*|="<br>af|a<br>rs|



###### Control of Gene Expression in Bacteria 483 

The catabolite activator protein exerts positive control on more than 20 operons of E. coli. The response to CAP varies among these operons: some are activated by low levels of CAP, whereas others require higher levels. CAP contains a helix-turn-helix DNA-binding motif\(see Figure 16.2a), and when it binds at the CAP site on DNA, it causes the DNA helix to bend (Figure 16.13). The bent helix enables CAP to facilitate the binding of RNA polymerase at the promoter and the initiation of transcription. BEGYaTy ae THINK-PAIR-SHARE Question 5 3 stimulate high levels of cAMP, resulting in increased cAMPRNA polymerase to the Jac promoter and increases transcription of the lac genes approximately 50-fold. \Slac structural genes takes place|\ Low concentrations|of glucose CAP binding to DNA. This increase enhances the binding of lated so that it is inversely proportional to the level of available the amount of cAMP, so little cAMP-CAP complex is available to bind to the DNA. Consequently, RNA polymerase has of the lac operon—one on the bacterial chromosome and ulator gene, but the normal regulator gene in the upper ing to other molecules (trans acting), so in the absence of glucose High comcentratindof glucose within the cell lower d. This strain is a partial diploid, which possesses two copies poor affinity for the lac promoter, and little transcription of the the other on a plasmid. The copy of the lac operon represented in the upper part of the genotype (before the slash) has mutations in both the lacZ and the lacY genes, so it is not capable of encoding (-galactosidase or permease under any conditions. The copy represented in the lower part of the genotype (after the slash) has a defective reglactose, it binds to the lower copy and inhibits transcription. Therefore, no G-galactosidase or permease is produced when lactose is absent. In the presence of lactose, the repressor cannot bind to the operator, so the structural genes in the lower copy of the /ac operon are transcribed, and (3-galactosidase and permease are produced. copy produces a repressor protein that is capable of diffustake place. Therefore, 3-galactosidase and permease are c. In this strain, the promoter is mutated, so RNA polynot produced under any conditions. merase is unable to bind to it, and transcription does not b. The structural lacZ gene is mutated, so G-galactosidase is not produced under any conditions. The lacO gene has a times. Therefore, permease is produced in both the presence and the absence of lactose. constitutive mutation, which means that the repressor is unable to bind to /acO, so transcription takes place at all is absent. But how is the expression of the lac operon influenced by glucose? What brings about catabolite repression? In spite of being termed “repression” which might sugcontrol brought about by a repressor binding to the operator trol is accomplished through the binding of a protein called nucleotides long and is located within or slightly upstream of bound to the DNA. Before CAP can bind, however, it must form a complex with a modified nucleotide called 3', 5'-cyclic adenosine monophosphate (cyclic AMP, or cAMP), which is important in cellular signaling processes in both bacterial and gest negative control, catabolite repression actually results from positive control (transcription is turned on) in response to low glucose. (This regulation is in addition to the negative of the lac operon when lactose is absent.) This positive conthe catabolite activator protein (CAP) to a site that is about 22 the promoter of the Jac genes (Figure 16.12). RNA polymerase does not bind efficiently to many promoters unless CAP is first eukaryotic cells. In E. coli, the concentration of cAMP is regua. All the genes possess normal sequences, so the lac operon protein binds to the operator and inhibits the transcripfunctions normally: when lactose is absent, the repressor tion of the structural genes, so G-galactosidase and perof it is converted into allolactose, which binds to the repressor and makes it inactive; thus, the repressor does not bind to the operator, so the structural genes are transcribed and 3-galactosidase and permease are produced. mease are not produced. When lactose is present, some 

») Now try your hand at predicting the outcome of different lac mutations by working Problem 21 at the end of the chapter. Positive Control and Catabolite Repression As we've seen, E. coli and many other bacteria metabolize glucose preferentially, even in the presence of lactose and other sugars. They do so because glucose enters glycolysis without further modification and therefore requires less energy to metabolize than do other sugars.\When glucose is available, genes that participate<sup>inthemetabolismof other</sup> sugars are turned off through<sup>a processknownascatabolite</sup> repression..Efficient<sup>transcriptionof thelacoperon,for</sup> example, takes place<sup>only if lactoseis presentandglucose</sup> 

In spite of its name, catabolite repression is a type of positive control. The catabolite activator protein (CAP), complexed with cAMP, binds to a site at or near the /ac promoter and stimulates the binding of RNA polymerase. Cellular levels of cAMP are controlled by glucose; a low glucose level increases the abundance of cAMP and enhances the transcription of the /ac structural genes. 

###### VY CONCEPT CHECK 7 

What is the effect of high levels of glucose on the /ac operon? 

a._ Transcription is stimulated. 6. Little transcription takes place. c. Transcription is not affected. 

d. Transcription may be stimulated or inhibited, depending on the | levels of lactose. 



<!-- Start of picture text -->
484  CHAPTER  16<br><!-- End of picture text -->



<!-- Start of picture text -->
When  glucose  is low.<br>|  Levels  of CAMP  are  high,  cAMP  readily  binds  CAP,  ...lncreasing  the S|<br>| and  the  CAP—cAMP  complex  binds  DNA....  of polymerase  binding.<br>> & &  |<br>Dg  acta  hee  ae polymerase  \<br>{sc iscom a mntomal Achaea  .  acP7EROR7, — t=  Selatye  lac  (aa = aoe ;  .  =<br>Transcription  —  When  lactose  Is present,<br>and  translation  the  result  is high  rates  of<br>transcription  and  translation<br>| of the  structural  genes...<br>v<br>Enzymes  ae  ace<br>$-Galactosidase  Permease  Transacetylase<br>ap Glucose<br>><br>Lactose  Sed Galactose<br>When  glucose  is high  ...and  the  production  of<br>og glucose  from  lactose.<br>Levels  of cAMP  are  low,  and  cAMP  a RNA  polymerase  cannot  L  Nm<br>is less  likely to  bind  to  CAP.  bind  to  DNA  as  efficiently...  |<br>V  |<br>| /<br>polymerase RNA  |<br>SERS  ae  eae  x  lac0  A  —————————_—_ a ee  =  ene ER<br>...SO  transcription  t<br>is at  a  low  rate.  Little  transcription<br>|<br><!-- End of picture text -->

16.12 The catabolite activator protein (CAP) binds to the promoter of the /Jac operon and stimulates transcription. CAP must form a complex with 3’, 5’-cyclic adenosine monophosphate (cAMP) before binding to the promoter. The binding of CAMP-CAP to the promoter activates transcription by facilitating the binding of RNA polymerase. Levels of cAMP are inversely related to glucose levels: low concentrations of glucose stimulate high concentrations of cAMP, and high concentrations of glucose stimulate low concentrations of cAMP. 

###### The trp Operon of E. coli 

The /ac.operon just discussed is an inducible operon, one in which transcription does not normally take place and must be turned on. Other operons are repressible: transcription in these operons is normally turned on and must be repressed when the products of its structural genes are not needed. The tryptophan (trp) operon in E. coli, which controls the biosynthesis of the amino acid tryptophan, is an example of a negative repressible operon. genes (trpE, three enzymes (two of the enzymes consist of two polychorismate into tryptophan (Figure 16.14). The first strucThe trp operon contains five structural trpD, trpC, trpB, and trpA) that produce the components of peptide chains). These enzymes convert a precursor called tural gene, trpE, contains a long 5’ untranslated region 

these polypeptides. Instead, this 5’ UTR plays an important in Section 16.3. Upstream of the 5’ UTR is the frp When tryptophan levels are low, RNA polymerase binds to (5’ UTR) that is transcribed but does not encode any of role in another regulatory mechanism, which we'll describe promoter the promoter and transcribes the five structural genes into a single mRNA, which is then translated into the enzymes that convert chorismate into tryptophan. is a regulator gene, tophan repressor has two binding sites, one that binds to Some distance from the operon trp \trpR, which encodes a repressor protein that is normally inactive (see Figure 16.14). Like the lac repressor, the trypthe operator and another that binds to tryptophan (the corepressor). Binding with tryptophan causes a conformational change in the repressor that makes it capable 

###### Control of Gene Expression in Bacteria 485 

###### Transcription Through Attenuation, the 16.3 Some Operons Regulate Premature Termination of Transcription 



<!-- Start of picture text -->
(b)<br>CAMP-CAP  complex<br>Aes  DNA<br>CAP  MP)  RNA  polymerase<br>ste  AG a ae  ee =<br>Transcription<br>Promoter  Start  site<br><!-- End of picture text -->

16.13 The binding of the cAMP-CAP complex to DNA produces a sharp bend in DNA that activates transcription. 

of binding to the operator, which overlaps the promoter. When the operator is occupied by the repressor, RNA polymerase cannot bind to the promoter, and the structural genes cannot be transcribed. Thus, when cellular levels of tryptophan are low, transcription of the trp operon takes place and more tryptophan is synthesized; when cellular levels of tryptophan are high, transcription of the trp operon is inhibited and the synthesis of more tryptophan does not take place. 

The trp operon is a negative repressible operon that controls the biosynthesis of tryptophan. In a repressible operon, transcription is normally turned on and must be repressed; in the case of the trp operon, this is accomplished through the binding of tryptophan to the repressor, which renders the repressor active. The active repressor then binds to the operator and prevents RNA polymerase from transcribing the structural genes. 

###### VY CONCEPT CHECK 8 

In the trp operon, what happens to the trp repressor in the absence of tryptophan? a. It binds to the operator and represses transcription. b. It cannot bind to the operator, and transcription takes place It binds to the regulator gene and represses transcription d. It cannot bind to the regulator gene, and transcription takes place. c. 

Close examination of the trp operon reveals a region of 162 nucleotides that corresponds to the long 5’ UTR of the mRNA (mentioned in Section 16.2) transcribed from the trp operon (Figure 16.15a). The 5’ UTR (also called a leader) contains four regions with the following complementaritiesxregion [Tis complementary to region 2,/region 2 is complementary to region 3, and région 3\is complementary to region 4 (Figure 16.15b). These complementarities allow the 5’ UTR to fold into two different secondary structures (Figure 16. 15c), Only one of these secondary structures causes attenuation. | Onelof the secondary structures that can form in the 5’ UTR contains one hairpin produced by the base pairing of regions 1 and 2 and another hairpin produced by the base pairing of regions 3 and 4 (see Figure 16.15c, left). Notice that a string of uracil nucleotides follows the 3+4 hairpin. Not coincidentally, the structure of a bacterial intrinsic (rho-independent) terminator (see Figure 13.14) includes a hairpin followed by a string of uracil nucleotides; this secondary structure in the 5’ UTR of the trp operon is indeed a terminator of transcription and is called an attenuator. The attenuator forms when cellular levels of tryptophan are high, his colleagues made several observations in the early 1970s of mutant E. coli strains that exhibited high levels of transcription but in which control at the operator was unaffected, of only 140 nucleotides. These observations led Yanofsky to of transcription also regulates transcription in the trp operon. Attenuation first came to light when Charles Yanofsky)and that indicated that repression at the operator is not the only method of regulation of the trp operon. They isolated a series suggesting that some mechanism other than repression at the operator was controlling transcription. Furthermore, they observed that two mRNAs of different sizes were transcribed from the trp operon: a long mRNA containing sequences encoded by the structural genes and a much shorter mRNA propose that a mechanism that causes premature termination it is regulated both by repression and by attenuation. Most by both of them. We can understand the process of attenuation most easily by looking at one of the best-studied examples, which is found in the trp operon of E. coli. The trp operon is unusual in that ae operons are regulated by one of these mechanisms but not Attenuation in the trp Operon of E. coli We've now seen several different ways in which a cell regulates the initiation of transcription in an operon. Some attenuation, transcription begins at the transcription start site, but termination takes place prematurely, before the RNA polymerase even reaches the structural genes. Attenuation takes place in a number of participating in the biosynthesis of amino acids// operons have an additional level of control that affects the continuation of transcription rather than its initiation. In operons that encode enzymes 



<!-- Start of picture text -->
486  CHAPTER  16<br><!-- End of picture text -->



<!-- Start of picture text -->
RNA  pornerase  Structural  genes<br>AL<br>“Promoter  } Trt  UTR  tro  SBD ARB ARB trp A<br>The  trp repressor  Transcription  It cannot  bind  x  Transcription  Fy  ...and  transcription<br>is normally  inactive.  and  translation  to  the  operator...  a  and  translation  takes  place.<br>Inactive  regulator  e  re  Enzyme<br>protein  (repressor)<br>components<br>Chorismate  ———»  ———»  ———»  ———+ @ Tryptophan<br>When  tryptophan is low _<br><!-- End of picture text -->



<!-- Start of picture text -->
When tryptophan is high<br><!-- End of picture text -->



<!-- Start of picture text -->
Transcription<br>and  translation<br>Tryptophan  binds  to  The  trp  repressor  then<br>Inactive  regulator  the  repressor  and  binds  to  the  operator  and  |<br>protein  (repressor)  makes  it active.  shuts  transcription  off.<br><!-- End of picture text -->

16.14 The trp operon controls the biosynthesis of the amino acid tryptophan in E. coli. 

causing transcription to be terminated before the trp structural genes can be transcribed. When cellular levels of tryptophan are low, however, the alternative secondary structure of the 5’ UTR is produced by the base pairing of regions 2 and 3 (see Figure 16.15c, right). This base pairing also produces a hairpin, but this hairpin is not followed immediately by a string of uracil nucleotides, so this structure does not function as a terminator. RNA polymerase continues past the 5’ UTR into the coding regions of the structural genes, and the enzymes that synthesize tryptophan are produced. Because it prevents the termination of transcription, the 2+3 structure is called an antiterminator. 

To summarize, the 5’ UTR of the trp operon can fold into one of two secondary structures. When the tryptophan level is high, the 3.4 structure forms, transcription is terminated within the 5’ UTR, and no additional tryptophan is synthesized. When the tryptophan level is low, the 2+3 structure forms, transcription continues through the structural genes, and tryptophan is synthesized. The critical question, then, is this: Why does the 3+4 structure arise when the level of tryptophan in the cell is high, whereas the 2+3 structure arises when the level is low? 

Region 1 encodes a small polypeptide. Within the coding sequence for this polypeptide are two UGG codons, which for the translation of this 5’ UTR sequence. The small polyTo answer this question, we must take a closer look at the nucleotide sequence of the 5’ UTR. At the 5’ end, upstream of region 1, is a ribosome-binding site (see Figure 16.15a). specify the amino acid tryptophan, so tryptophan is required peptide encoded by this part of the 5’ UTR is presumed to 

be unstable; its only apparent function is to control attenuation. Although it was stated in Chapter 14 that 5’ UTR are not translated into proteins, the 5’ UTRof operons subject to attenuation are_exceptions to this rule.|The precise timing and interaction of transcription and translation in the 5’ UTR determine whether attenuation takes place. 

TRANSCRIPTION WHEN TRYPTOPHAN LEVELS ARE LOW Let's first consider what happens when intracellular levels of tryptophan are low. Recall that in prokaryotic cells, transcription and translation are coupled: while transcription is taking place at the 3’ end of the mRNA, translation is initiated at the 5’ end. RNA polymerase begins transcribing the DNA, producing region 1 of the 5’ UTR (Figure 16.16a). Closely following RNA polymerase, a ribosome binds to the 5’ UTR and begins to translate the protein-coding region. Meanwhile, RNA polymerase is transcribing region 2 (Figure 16.16b). Region 2 is complementary to region 1, but because the ribosome is translating region 1, the nucleotides in regions 1 and 2 cannot base pair. 

RNA polymerase begins to transcribe region 3, and the ribosome reaches the Trp codons (UGG) in region l. some sits at the Trp codons, awaiting the arrival of a When it reaches the Trp codons, the ribosome stalls (Figure 16.16c) because the level of tryptophan is low and tRNAs charged with tryptophan are scarce or unavailable. The ribotRNA however, hinder transcription; RNA polymerase continues charged with tryptophan. Stalling of the ribosome does not, to move along the DNA, and transcription gets ahead of translation. 

Control of Gene Expression in Bacteria 487 



<!-- Start of picture text -->
.<br>i  5’  UTR<br>tha  ad  Se eee<br>Regions:  |]  \trp  pcre<br>5! Ral  |  .<br>Ribosome- ———y  \<br>To<br>binding  site  UUUUUUU  Start.  codon<br>codons<br>Leader  peptide<br>|<br>mRNA  ppp  CGC<br>Met-Lys-  Ala-  lle-  Phe-  Val-Leu-  Lys-Gly-  Trp- Trp-Arg-Thr-  Ser-(<br>AUGAAAGCAAUUUUCGUACUGAAAGGUIC TT  aecpas<br>(b)  Sequence  of  5’  UTR  of  mRNA<br>(a)  mRNA  transcript  of  trp operon<br><!-- End of picture text -->

Thr- Gin-Met4 t End of S’UTR Site of transcription (c) < trp Egene attenuation 



<!-- Start of picture text -->
When  tryptophan  level  is low,  region<br>region  3 pairs  with  region  4.  This  2 pairs  with  region  3. This  structure<br>Li structure  terminates  transcription.  does  not  terminate  transcription.<br>1+2  and  3+4  2+3<br>secondary  structure  secondary  structure<br>Attenuation  Antitermination<br>(terminates  transcription)<br>Trp  wpe  es  le  When  tryptophan  level  is high,<br><!-- End of picture text -->

16.15 Two different secondary structures can be formed by the 5’ UTR of the mRNA transcript of the trp operon. Because the ribosome is stalled at the Trp codons in reaches the two Trp codons, codons, it doesn't doesn't region 1, region 2 is free to base pair with region 3, formtryptophan is abundant abundant and tRNAs tRNAs ing the 2+3 hairpin (Figure 16.16d). This hairpin does are readily available (Figure 16.16g). not cause termination, so transcription continues. Because note: because tryptophan is abundant, is abundant, abundant, region 3 is already paired with region 2, the 3+4 hairpin (the up with transcription. with transcription. transcription. attenuator) never forms, so attenuation does not take place, As it moves moves past region 1, the the and transcription continues. RNA polymerase continues region 2 (Figure 16.16h); meanwhile, along the DNA, past the 5’ UTR, transcribing all the struccompletes the transcription of region region tural genes into mRNA, which is translated into the enzymes 2 and and 3 are are complementary, the ribosome encoded by the trp operon. These enzymes then synthesize their pairing. tryptophan. RNA polymerase continues to move 

reaches the two Trp codons, codons, it doesn't doesn't slow or stall because tryptophan is abundant abundant and tRNAs tRNAs charged with tryptophan are readily available (Figure 16.16g). This point is critical to note: because tryptophan is abundant, is abundant, abundant, translation can keep up with transcription. with transcription. transcription. As it moves moves past region 1, the the ribosome partly covers region 2 (Figure 16.16h); meanwhile, RNA polymerase completes the transcription of region region 3. Although regions 2 and and 3 are are complementary, the ribosome physically blocks their pairing. 

RNA polymerase continues to move along the DNA, eventually transcribing region 4 of the 5’ UTR. Region 4 is complementary to region 3, and because region 3 cannot base pair with region 2, it pairs with region 4. The pairing of regions 3 and 4 (see Figure 16.16h) produces the attenuator, and transcription terminates just beyond region 4. The structural genes are not transcribed, no tryptophanproducing enzymes are translated, and no additional tryptophan is synthesized. 

TRANSCRIPTION WHEN TRYPTOPHAN LEVELS ARE HIGH Now let’s see what<sup>happenswhenintracellularlev-</sup> els of tryptophan are high.<sup>Onceagain,RNApolymerase</sup> begins transcribing<sup>theDNA,producingregion I)ofthe</sup> 5’ UTR (Figure 16.16e).<sup>Closely followingRNA polymerase,</sup> a ribosome binds | to the 5’ UTR and begins to translate the protein-coding region (Figure 16.16f). When the ribosome 

488 CHAPTER 16 



<!-- Start of picture text -->
When  tryptophan  level  is  low  mRNA  RNA  polymerase<br>(a) RNA  polymerase  begins ‘  transcribing nip  the  Pr DNA SS aoneee  Ee ti, |  Trp _/ oe codons m  mmc RT ——-<br>(b)  a  .  Ribosome  |<br>A ribosome  attaches  to the  5’  end  of the  mRNA<br>5’  UTR  and  translates  region  1 while  'Z DNA<br>if region  2 is being  transcribed.<br>(c)  =<br>The  ribosome  stalls  at the  Trp codons<br>in region  1 because  tryptophan  is low.  mRNA<br>Because  the  ribosome  is stalled,  region  2<br>is not  covered  by the  ribosome  when  DNA  —  2<br>region 3 is transcribed.  °  re<br>(d)<br>When  region  3 is transcribed,  it pairs  with  |<br>region  2. When  region 4 is transcribed,  it<br>cannot  pair with  region  3 because  region  3 is<br>already  paired  with  region  2; the  attenuator<br>never  forms,  and  transcription  continues.<br>|  When  tryptophan  level  is  high<br>(e)<br>RNA  polymerase  begins  transcribing  D<br>DNA,  producing  region  1 of the  5’  UTR.<br>(f)<br>A ribosome  binds  to  the  5’  end  of the<br>5’  UTR  and  translates  region  1<br>while  region  2 is being  transcribed.<br>(g)<br>RNA  polymerase  transcribes  region  3.<br>The  ribosome  does  not  stall  at the  Trp<br>codons  because  tryptophan  is abundant.<br>(h)<br>The  ribosome  covers  part  of region  2,<br>preventing  it from  pairing  with  region  3.<br>Region 4 is transcribed  and  pairs  with<br>region  3, producing  the  attenuator  that<br>terminates  transcription.<br>L DNA,  producing  region  1 of the  5’  UTR.  2  3  4<br><!-- End of picture text -->

16.16 Whether the premature termination of transcription (attenuation) takes place in the trp operon depends on the cellular level of tryptophan. 

Control of Gene Expression in Bacteria 489 

|aie<br>E|ventsintheprocess|ofattenuation|||
|---|---|---|---|---|
|Intracellular<br>Levelof<br>Tryptophan<br>|Ribosome<br>StallsatTrp<br>Codons<br>|PositionofRibosome<br>WhenRegion3Is<br>Transcribed|Secondary<br>Structureof<br>5’UTR|Terminationof<br>Transcriptionof<br>trpOperon|
|High<br>|No<br>|Coversregion2|3+4hairpin|Yes|
|Low|Yes|Coversregion1|2+3hairpin|No|



trpE gene (see Figure 16.15a). ~ THINK-PAIR-SHARE Questions 6 and7 3 Why Does Attenuation Take Place in the trp Operon? at the Trp codons. A second factor is the synchronization tRNA molecules charged with tryptophan because their availability is what determines whether the ribosome stalls of transcription and translation, which is critical to attenuation. Synchronization is achieved through a site located in region | of the 5’ UTR where RNA polymerase pauses. ary structure that inhibits further transcription. Thus, the RNA polymerase stops temporarily at the pause site, allowing time for a ribosome to bind to the 5’ end of the mRNA. As the riboseméapproaches the secondary structure in the RNA, it disrupts that structure and transcription allows to continue. Translation then closely follows transcription. It is important to point out that ribosomes do not traverse the convoluted hairpins of the 5’ UTR to translate the structural genes. Ribosomes that attach to the 5’ end of region 1 of the ribosomes translating the structural genes attach to a differA key factor controlling attenuation is the number of When this site is transcribed, the RNA folds into a secondmRNA encounter a stop codon at the end of region 1° New ent ribosome-binding site located near the - beginning of the marized in Table 16.3. Try pausing the ribosome at the Trp Important events in the process of attenuation are sumcodons for different lengths of time in Animation 16.2 and see what effect the pause has on transcription. 

Why do bacteria need attenuation in the trp operon? Shouldn't repression at the operator prevent transcription from taking place when tryptophan levels in the cell are high? Why does the cell have two types of control? Part of the answer is that repression is never complete. Some transcription is initiated even when the trp repressor is active; repression reduces transcription only as much as 70-fold. Attenuation can further reduce transcription another 8- to 10-fold, so together, the two processes are capable of reducing transcription of the trp operon more than 600-fold. Both mechanisms provide E. coli with a much finer degree of control over tryptophan synthesis than either could achieve alone. Another reason for this dual control is that attenuation and repression respond to different signals: repression responds to cellular levels of tryptophan, whereas attenuation responds to the availability of tRNAs charged with 

attenuation. The trp repressor may have evolved primarily Finally, the trp repressor affects several operons in addition to the trp operon. At an early stage in the evolution of E. coli, the trp operon may have been controlled only by to control the other operons and only incidentally affects the trp operon. ability to respond to these different signals is advantageous. tryptophan. There might be circumstances in which a cell’s 

must simultaneously visualize two dynamic processes— nation of transcription, not translation (although events in Attenuation often causes confusion because we know that it's harder to imagine that the effects of translation could in prokaryotic cells, and events in one process can easily Attenuation is a difficult process to grasp because you them. Remember that attenuation refers to the early termitranslation bring about the termination of transcription). with the idea that transcription might affect translation, but influence transcription, as they do in attenuation. The reality is that transcription and translation are closely coupled affect the other. transcription and translation—and it’s easy to confuse transcription must precede translation. Were comfortable 

The trp operon regulates transcription through attenuation as well as through repression. In attenuation, transcription is initiated but is terminated prematurely. When tryptophan levels are low, the ribosome stalls at Trp codons, and transcription continues. When tryptophan levels are high, the ribosome does not stall at Trp codons, and the 5’ UTR adopts a secondary structure that terminates transcription before the structural genes can be transcribed. 

###### VU CONCEPT CHECK 9 

Attenuation results when which regions of the 5’ UTR pair? a. 1and3 b. 2 and 3 c. 2and4 d, 3 and4 

16.4 Other Sequences Control the Expression of Some Bacterial Genes Several types of sequences outside operons affect the expression of some genes in bacteria. These sequences include bacterial enhancers and several types of RNA regulators. 

###### 490 CHAPTER 16 

THINK-PAIR-SHARE Question 8 » _ for mRNA-interfering camplementary RNA—is activated, cules in a wide range of bacterial species. the membrane. Under most conditions, the ompF gene is transcribed and translated and the OmpF protein is synthesized. However, when the osmolarity of the medium increases, the cell depresses the production of OmpF protein to help maintain cellular osmolarity. A regulatory gene named micF— and micF RNA is produced (Figure 16.17b). The micF RNA, an antisense RNA, binds to a complementary sequence in the 5’ UTR of the ompF mRNA and inhibits the binding of the ribosome. This inhibition reduces the amount of translation (see Figure 16.17b), which results in fewer. OmpF proteins in the outer membrane and thus reduces the movement of substances across the membrane owing to the changes in osmolarity. Research has detected many antisense RNA mole- 

###### Bacterial Enhancers 

An enhancer is a DNA element that affects transcription, but in contrast to promoters, an enhancer is typically found some distance from the gene whose transcription it affects (see Chapter 17). Enhancers were originally described in eukaryotes, but research now indicates that some also occur in bacteria and archaea. 

Like enhancers in eukaryotes, bacterial enhancers contain binding sites for proteins that increase the rate of transcription at promoters that are distant from the enhancer. They do this by causing the DNA between the promoter and the enhancer toJoop ott, so that the transcription activator bound to the enhancer directly interacts with RNA polymerase at the promoter. Enhancers are position independent, meaning that they can be moved without affecting their ability to enhance transcription. Most bacterial enhancers are found upstream)of genes that use a special type of sigma factor (see Chapter 13) known as sigma 54 (0). Enhancers will be discussed in more detail in Chapter 17. 

###### Riboswitche 

We have seen that operons of bacteria contain DNA sequences (promoters and operator sites) where the binding of small molecules induces or represses transcription. Some mRNA molecules contain regulatory sequences called riboswitches, where regulatory molecules can bind and affect gene expression by influencing the formation of secondary structures in the mRNA (Figure 16.18). Riboswitches appear to be common in bacteria, regulating about 4% of all bacterial genes. They are are also present in archaea, archaea, fungi, and plants. Riboswitches, which are typically found in the 5’ UTR UTR of the the mRNA, can fold into compact RNA secondary structures with a base stem and several branching hairpins. In some cases, a small regulatory molecule binds to the riboswitch and stabilizes a terminator, which causes premature termination of transcription. transcription. In other cases, the binding of a regulatory molecule stabilizes a secondary structure that 

Bacterial enhancers increase the rate of transcription at genes that are distant from the enhancer. 

###### Antisense RNA 



<!-- Start of picture text -->
Some  RNA  molecules  are  complementary  to  particular  rial  genes.  They are are  also  present  in archaea, archaea,  fungi,  and  plants.<br>sequences  on  mRNAs.  These  molecules,  called  antisense  Riboswitches,  which  are  typically  found  in  the  5’ UTR UTR<br>RNA,  control  gene  expression  by binding  to sequences  on  of the the  mRNA,  can  fold  into  compact  RNA  secondary  struc-<br>mRNA  and  inhibiting  its translation.  Translational  control  by  tures  with  a  base  stem  and  several  branching  hairpins.  In<br>antisense  RNA is  seen  in the  regulation  of the  ompF gene  of  some  cases,  a  small  regulatory  molecule  binds  to  the  ribo-<br>E. coli (Figure  16.17a).  This  gene  encodes  an  outer-membrane  switch  and  stabilizes  a  terminator,  which  causes  premature<br>protein  that  functions  as  a  channel  for  the  passive  diffu-  termination  of transcription. transcription.  In  other  cases,  the  binding  of<br>sion  of small  polar  molecules,  such  as  water  and  ions,  across  a  regulatory  molecule  stabilizes  a  secondary  structure  that<br>@)  When  extracellular  UE  High  osmolarity  "When  extracellular  |<br>osmolarity  is low,...  osmolarity is  high,...  |<br>ompF gene  micF gene  ompF  gene<br>ae  es<br>Seay<br>Transcription |  Transcription  |  Transcription.<br>MRNA  rE eee  ANtiS@rnS¢  sume  MRNA  ssaso cee ’  RE<br>...the  ompF  mRNA  is<br>translated  to  produce<br>| Translation  |  OmpF  protein.<br>and  micF  RNA  is produced  Translation”<br>...the  micF  gene  is activate :<br>ect  ieeeenecemineemeeeee  Ot  micF RNA pairs with the 5’ |  |<br>3'  end  of ompF  RNA,  blockin 9g  | aR<br>the  ribosome-binding  site.  3°<br>Synthesis  of the  OmpF  |<br>|  ~~  Ribosome<br>]  protein  is reduced.<br>€=—  OmprF  No  translation<br>protein<br>:  ae  RNA<br><!-- End of picture text -->

16.17 Antisense RNA can regulate translation. 

Control of Gene Expression in Bacteria 491 

###### (a) Regulatory protein present 

###### (b) Regulatory protein absent 



<!-- Start of picture text -->
f<br>Regulatory  A regulatory  protein  Without  the  regulatory<br>protein  binds  to the  riboswitch  protein,  the  riboswitch<br>and  stabilizes  a<br>assumes  an  alternative<br>secondary  structure...<br>secondary  structure...<br>Riboswitch <<br>...that  makes  the<br>...that  masks  a<br>ribosome-binding  site<br>Ribosome-  <4 ribosome-binding site.<br>available.<br>binding  site<br>oy  Gene  ote  Gene  2<br>No  translation  Ribosome-  Translation<br>takes  place.  binding  site  takes  place.<br>No translation  |<br><!-- End of picture text -->

16.18 Riboswitches are RNA sequences in mRNA that affect gene expression. 

masks the ribosome-binding site, preventing the initiation of translation. When not bound by the regulatory molecule, the riboswitch assumes an alternative structure that eliminates the premature terminator or makes the ribosome-binding site available. 

A RIBOSWITCH CONTROLS THE SYNTHESIS OF VITAMIN B12 An example of a riboswitch is seen in the bacterial genes that encode enzymes that play roles in the synthesis of vitamin B12. The genes for these enzymes are transcribed into an MRNA molecule that contains a riboswitch. When the activated form of vitamin B12—called coenzyme B12—is present, it binds to the riboswitch, and the mRNA folds into a secondary structure that obstructs the ribosome-binding site. Consequently, no translation of the mRNA takes place. In the absence of coenzyme B12, the mRNA assumes a different secondary structure. This secondary structure does not obstruct the ribosome-binding site, so translation is initiated, the enzymes are synthesized, and vitamin B12 is produced. For some riboswitches, the regulatory molecule acts as a repressor (as just described) by inhibiting transcription or translation; for others, the regulatory molecule acts as an inducer by causing the formation of a secondary<sup>structurethatallowstranscriptionor</sup> translation to take place. 

###### RNA-Mediated Repression Through Ribozymes 

terium Bacillus subtilis. Transcription of this gene produces an mRNA molecule that encodes the enzyme glutamine: -fructose-6-phosphate amidotransferase (Figure 16.19), 



<!-- Start of picture text -->
DNA<br><!-- End of picture text -->



<!-- Start of picture text -->
Rbozyme. ? é<br>glms  MRNA  5’ pee  =  = EEE<br>Transcription  and<br>translation  of the<br>Glutamine:fructose-6-  gimS gene  produce<br>phosphate  an  enzyme...<br>amidotransferase<br>...that  helps<br>synthesize  the<br>es   -V  sugar  GIcN6P.<br>Precursor  GIcN6P<br>GIcN6P  binds  to the<br>ribozyme  and  induces<br>self-cleavage  of the<br>mRNA.<br>glmS  MRNA  5°<br>ween  mlb  Ge  am  3'<br><!-- End of picture text -->

16.19 Ribozymes, when bound by small regulatory molecules, can induce the cleavage and degradation of mRNA. 

###### 492 CHAPTER 16 

which helps synthesize a small sugar called glucosamine6-phosphate (GlcN6P). Within the 5’ UTR of the glmS mRNA are about 75 nucleotides that act as a ribozyme. When GlcN6P is absent from the cell, the glmS gene is transcribed and translated to produce the enzyme, which synthesizes GlcN6P. However, when sufficient GlcN6P is present, the sugar binds to the ribozyme sequence of the MRNA, which then induces self-cleavage of the mRNA—the ribozyme breaks the sugarphosphate backbone of the RNA. This cleavage prevents translation of the mRNA. 

In bacterial cells, antisense RNA can inhibit translation by binding to complementary sequences in the 5’ UTR of mRNA and preventing the attachment of a ribosome. Riboswitches are sequences in mRNA molecules that bind regulatory molecules and induce changes in the secondary structure of the mRNA that affect its translation. In RNA-mediated repression, a ribozyme sequence on the mRNA induces self-cleavage and degradation of the mRNA when bound by a regulatory molecule. 

###### CHAPTER SUMMARY 

Section 16.1 Learning Objective: Be able to explain why regulation of gene expression is important and the different levels at which gene regulation may occur. 

= Gene expression can be controlled at different levels along the molecular pathway from DNA to protein, including the alteration of DNA or chromatin structure, transcription, mRNA processing, mRNA stability, translation, and posttranslational modification. Much of gene regulation takes place through the action of regulatory proteins that recognize and bind to regulatory elements in DNA. 

Section 16.2 Learning Objective: Be able to explain how operons control transcription in bacterial genes. 

m Genes in bacterial cells are typically clustered into operons—groups of functionally related structural genes and the sequences that control their transcription. Structural genes in an operon are transcribed together as a single mRNA molecule. 

normally off and must be turned on; in repressible u In negative control, a repressor protein binds to DNA and inhibits transcription. In positive control, an activator protein binds to DNA and stimulates transcription. In inducible operons, transcription is operons, transcription is normally on and must be turned off. 

lactose, a repressor binds to the operator (-galactosidase, permease, and transacetylase. When which binds to and inactivates the repressor, allowing the structural genes to be transcribed. = The lac operon of E. coli is a negative inducible operon. In the absence of and prevents the transcription of genes that encode lactose is present, some of it is converted into allolactose, 

a Positive control of the Jac operon and other operons occurs through catabolite repression. When complexed with cyclic AMP, the catabolite activator protein binds to a site at or near the promoter and stimulates the transcription of the structural genes. Levels of cAMP are inversely correlated with glucose, so low levels of glucose stimulate transcription and high levels inhibit transcription. 

a The trp operon of E. coli is a negative repressible operon that controls the biosynthesis of tryptophan. 

Section 16.3 Learning Objective: Be able to describe the process of gene regulation through attenuation. 

= Attenuation causes premature termination of transcription. It takes place through the close coupling of transcription and translation and depends on the secondary structure of the 5’ UTR sequence. 

how sequences outside the operon control gene Section 16.4 Learning Objective: Be able to describe expression in bacteria. 

= Bacterial enhancers increase the rate of transcription at genes that are distant from the enhancer. Antisense RNAs are complementary to sequences in mRNA and may inhibit translation by binding to these sequences, thereby preventing the attachment or progress of the ribosome. = 

> =» When bound by a regulatory molecule, riboswitches 

> in an mRNA molecule induce changes in the secondary structure of the mRNA that affect its translation. Some cleavage and degradation when bound by a regulatory mRNAs possess ribozyme sequences that induce selfmolecule. 

Control of Gene Expression in Bacteria 493 

###### IMPORTANT TERMS 

operon (p. 473) constitutive (p. 471) regulatory element (p. 471) domain (p. 472) regulator gene (p. 474) gene regulation (p. 470) structural gene (p. 471) regulatory gene (p. 471) 

attenuation (p. 485) repressible operon (p. 474) regulator protein (p. 474) corepressor (p. 475) 3', 5!-cyclic adenosine operator (p. 474) monophosphate negative control (p. 474) induction (p. 477) partial diploid (p. 479) inducible operon (p. 474) catabolite attenuator (p. 485) antiterminator (p. 486) catabolite activator protein antisense RNA (p. 490) allosteric protein (p. 474) (CAP) (p. 483) riboswitch (p. 490) coordinate (cAMP) (p. 483) positive control (p. 474) repression (p. 483) inducer (p. 474) 

###### ANSWERS TO CONCEPT CHECKS 

> 1. A constitutive gene is not regulated and is expressed continually. 

2. Transcription is the first step in the process of information transfer from DNA to protein. For cellular efficiency, gene expression is often regulated early in the process of protein production. 

3. b 

###### Oo 

###### WORKED PROBLEMS 

###### Problem 1 

The fox operon, which has sequences A, B, C, and D (which may represent either structural genes or regulatory sequences), encodes enzymes 1 and 2. These enzymes are normally produced in the presence of compound Fox. Mutations in sequences A, B, C, and D have the following effects, where a plus sign (+) indicates that the enzyme is synthesized and a minus sign (—) indicates that the enzyme is not synthesized. 

Fox absent Fox present Mutation in Enzyme 1 Enzyme 2 Enzyme 1 Enzyme 2 sequence No mutation = =~ + + A —_ — = =f B = = = = C ss _ + = D + + + + Is the fox operon the fox operon fox operon operon inducible or repressible? Indicate which sequence<sup>(A, B, C, or B, C, or C, or orD)is part partof the thefollowingcomponentsof the theoperon.Each</sup> sequence should be used used only once. once. For each mutation, whether enzyme 1 and enzyme 2 are i ion i ired in your answer to the the ent os aes aes produced in the presence the presence presence<sup>andabsenceof Fox.</sup> problem? Regulator gene pee. pee. Structural gene for enzyme enzyme 1 i, a ns a ns ns Structural gene for enzyme enzyme 2 Solution Strategy What information is provided provided to solve the problem? Whether the fox operon fox operon operon is inducible inducible or repressible. For help with this problem, review: Section 16.2. 

a. Is the fox operon the fox operon fox operon operon inducible or repressible? 

b. Indicate which sequence<sup>(A, B, C, or B, C, or C, or orD)is part partof the thefollowingcomponentsof the theoperon.Each</sup> sequence should be used used only once. once. For each mutation, whether enzyme i ion i ired in your answer to the the See ent os aes aes produced in the presence the presence presence<sup>andabsence</sup> problem? Regulator gene pee. pee. Structural gene for enzyme enzyme 1 i, a ns a ns ns Structural gene for enzyme enzyme 2 »> Solution Strategy What information is provided provided to 

a. Whether the fox operon fox operon operon is inducible inducible or repressible. b. Which sequence represents each part of the operon. 

Hint: Review Figure 16.16 for a summary of attenuation 

###### 494 CHAPTER 16 

in C affects only enzyme 2, which is not produced in the presence or absence of Fox; enzyme 1 is produced normally (only in the presence of Fox), so the mutation in C most likely occurs in the structural gene for enzyme 2. The mutation in D is constitutive, allowing the production of enzymes enzymes 1 and and 2 whether whether or not Fox is present. present. This mutation most likely occurs in the regulator gene, producing a defective repressor that is unable unable to bind to the operator under any conditions. 

###### >») Solution Steps 

a. When no mutations are present, enzymes 1 and 2 are produced in the presence of Fox but not in its absence, indicating that the operon is inducible and that Fox is the inducer. 

b. The mutation in A allows the production of enzyme 2 in tion of enzymes enzymes 1 and and 2 whether whether or not Fox is present. present. the presence of Fox, but enzyme 1 is not produced in the This mutation most likely occurs in the regulator gene, presence or absence of Fox, and so A must have a mutation producing a defective repressor that is unable unable to bind to in the structural gene for enzyme 1. With the mutation the operator under any conditions. in B, neither enzyme is produced under any conditions, so this mutation most likely occurs in the promoter and Regulator gene _D Structural gene for enzyme 1 AL prevents RNA polymerase from binding. The mutation Promoter _B_ Structural gene for enzyme 2 a 

###### Problem 2 

A mutation occurs in the 5’ UTR of the trp operon that reduces the ability of region 2 to pair with region 3. What will the effect of this mutation be when the tryptophan level is high? When the tryptophan level is low? »> Solution Strategy »> Solution Solution Steps 

###### »> Solution Solution Steps 

What information is required in your answer to the problem? The effect of the mutation when tryptophan is high and when it is low. 

When the tryptophan level is high, regions 2 and Figure 3 do not normally pair, and therefore the mutation will have no effect. When the tryptophan level is low, however, the ribosome normally stalls at the Trp codons in region 1 and does not cover region 2, so regions 2 and 3 are free to pair, which prevents regions 3 and 4 from pairing and forming a terminator, which would end transcription. If regions 2 and 3 cannot pair, then regions 3 and 4 will pair even when tryptophan is low, and attenuation will always take place. Therefore, no tryptophan will be synthesized even in the absence of tryptophan. 

What information is provided to solve the problem? 

- = The mutation occurs in the 5’ UTR of the trp operon. = The mutation reduces the ability of region 2 to pair with region 3. 

For help with this problem, review: Section 16.3. 

###### COMPREHENSION QUESTIONS 

###### Section 16.1 

1. Why is gene regulation important for bacterial cells? 2. Name six different levels at which gene expression might be controlled. 

###### Section 16.2 

3. Draw a picture illustrating the general structure of an operon, and identify its parts. 

4. What is the difference between positive and negative control? What is the difference between inducible and repressible operons? 

- metabolism of lactose. 

- 5. Briefly describe the lac operon and how it controls the 

‘ _ 

6. What is catabolite repression? How does it allow a bacterial cell to use glucose in preference to other sugars? 

###### Section 16.3 

- the attenuator forms when tryptophan levels are high and 

- 7. What is attenuation? What are the mechanisms by which the antiterminator forms when tryptophan levels are low? 

###### Section 16.4 

8. What is antisense RNA? How does it control gene expression? 

###### 9. What are riboswitches? How do they control RNA-mediated repression? gene expression? How do riboswitches differ from 

###### Control of Gene Expression in Bacteria 495 

###### APPLICATION QUESTIONS AND PROBLEMS 

###### a 

###### Section 16.1 “ns> how are they different in terms of their depictions of the 10. How are Figure 16.1 and Figure 10.17a similar and flow of information within the cell? 

S. pneumoniae exhibit positive or negative control? Explain your answer. produced by the bacteria and exported into the surrounding medium. When enough CSP accumulates, it attaches to a receptor on the bacterial cell membrane, carry out transformation requires from 105 to 124 genes, collectively termed the com regulon. The com regulon is activated in response to a protein called competence-stimulating peptide (CSP), which is which then activates a regulator protein that stimulates the transcription of genes within the com regulon and sets in motion a series of reactions that ultimately result in transformation. Does the com regulon in 

11. Examine Figure 16.2b. Why do you think the motif of the DNA-binding protein shown is called a zinc-finger motif? 

###### Section 16.2 

- control, indicate whether the protein produced by the 

- *12. For each of the following types of transcriptional regulator gene will be synthesized initially as an active repressor or as an inactive repressor. 

17. Under which of the following conditions would a lac operon produce the greatest amount of (3-galactosidase? The least? Explain your reasoning. 

- a. Negative control in a repressible operon 

- b. Negative control in an inducible operon 

13. A mutation at the operator prevents the regulator protein from binding. What effect will this mutation have in the following types of operons? 

a. Regulator protein is a repressor of a repressible operon. b. Regulator protein is a repressor of an inducible operon. 

14. The blob operon produces enzymes that convert compound A into compound B. The operon is controlled by regulator gene S. Normally, the enzymes are synthesized only in the absence of compound B. If gene S is mutated, the enzymes are synthesized in the presence and in the absence of compound B. Does gene S produce a regulator protein that exhibits positive or negative control? Is this operon inducible or repressible? 

*15. A mutation prevents the catabolite activator protein (CAP) from binding to the promoter in the lac operon. What will the effect of this mutation be on the transcription of the operon? 

###### Lactose present Glucose present Condition 1 Yes No Condition 2 No Yes Condition 3 Yes Yes Condition 4 No No 

18. Were the partial diploid strains of E. coli used by connect Jacob and Monod in their analysis of the Jac operon F*, F-, or F’ cells? Explain your answer. (See Section 9.2 for a discussion of these different types of bacterial cells.) 19. A mutant strain of E. coli produces (-galactosidase in both the presence and the absence of lactose. Where in the operon might the mutation in this strain be located? 

20. Examine Figure 16.7. What would be the effect of a drug that altered the structure of allolactose so that it was unable to bind to the regulator protein? 

16. Transformation is a process in which bacteria take up connect new DNA released by<sup>deadcellsandintegrateit into</sup> their own genomes (see<sup>Chapter9). In Streptococcus</sup> pneumoniae (which causes many cases of pneumonia, inner-ear infections,<sup>andmeningitis),the ability to</sup> Lactose lacI*+ lacP* lacO* lacZ~* lacY~ lacI~ lacP* lacO*<sup>lacZ*lacY~</sup> lacI* lacP* lacO‘ lacZ* lacY* lacI~ lacP* lacO*<sup>lacZ~*lacY~</sup> lacI~ lacP~ lacO*<sup>lacZ*lacY*</sup> **e** e na na Genotype of strain (-Galactosidase 

- *21. For E. coli strains with the following lac genotypes (and genotypes on the next page), use a plus sign (+) to indicate the synthesis of 3-galactosidase and permease and a minus sign (—) to indicate no synthesis of the proteins. 



<!-- Start of picture text -->
Lactose present<br>Permease  (3-Galactosidase  Permease<br><!-- End of picture text -->

###### Lactose absent 

###### **e** e na na (-Galactosidase 

###### 496 CHAPTER 16 

###### Genotype of strain 



<!-- Start of picture text -->
Lactose  absent  Lactose  present<br>(-Galactosidase  Permease  (3-Galactosidase  Permease<br><!-- End of picture text -->

lacI* lacP* lacO* lacZ~ lacY* / lacI~ lacP* lacO* lacZ* lacY~ 

lacI~ lacP* lacO* lacZ* lacY* | lacI* lacPt lacO* lacZ~ lacY~ lacI~ lacP* lacO* lacZ* lacY~ / lacI* lacP~ lacOt lacZ~ lacY* lacI* lacP~ lacO‘ lacZ~ lacY* / lacI~ lacP™ lacO™ lacZ lacy lacI* lacP* lacO* lacZ+ lacYt / lacI* lacP* lacO* lacZ* lacy* lacI® lacP* lacO* lacZ* lacY~/ lacI* lacP* lacO* lacZ~ lacy+ lacI® lacP~ lacO* lacZ~ lacY* / lacI* lacP* lacO* lacZ* lacy+ 

22. Give all possible genotypes of a lac operon that produces, or fails to produce, (3-galactosidase and permease under the following conditions. Do not give partial-diploid genotypes. 



<!-- Start of picture text -->
Lact actose  a b se nt  L actose  P present<br>(-Galactosidase  Permease  (3-Galactosidase  Permease<br>a :  =  -  7  +<br>b.  =  =  =  16<br>c  =  =  +  =<br>d.  ar  AE  t:  “+<br>x  .  =  re  ,<br>f.  a5  a  +  cs<br>g.  =  a  =  ai<br><!-- End of picture text -->

*23. Explain why mutations in the lac gene are trans in their effects, but mutations in the lacO gene are cis in their effects. 



<!-- Start of picture text -->
any  Me  mmm  absent  mmm  present<br>Mutation  in<br>sequence  Enzyme1  Enzyme2  Enzyme1  Enzyme  2<br>No  mutation  a  4  ¥.  as<br>‘ “ e 5  ei =  2 s  t: ‘i.<br>a  &  ‘i  -<br>7  A  i  “  ‘i<br><!-- End of picture text -->

a. [s the mmm operon inducible or repressible? 

- b. Indicate which sequence (A, B, C, or D) is part of the following components of the operon: 

Regulator gene Promoter Structural gene for enzyme 1 

Structural gene for enzyme 2 

- : epee emo | 

- 3 ; wm regulation of genes taking part in the metabolism of tyraes (E. Engelsb tal. 1965 

- of the template strand.) Explain your reasoning. eogritig ca EE US ADEE S Oem aii ac gic 

- 24. Which strand of DNA (upper or lower) in Figure 16.8 

- eee Posie wi aistcks ape mA acta Sea paces ns is the template strand? (see Chapter 13 for a discussion AMERY 

- sequences A, B, C, and D have the following effects, enzyme is not synthesized. 

- 25. The mmm operon, which has sequences A, B, C, and D (which may be structural genes or regulatory sequences), encodes enzymes 1 and 2. Mutations in where a plus sign (+) indicates that the enzyme is synthesized and a minus sign (—) indicates that the of Bacteriology 90:946-957). Four structural genes A, B, D, and E). An additional sequence C is linked to genes A, B, and D. These are in the order D-A-B-C. Gene E is distant from the other genes. Engelsberg and encode enzymes that help metabolize arabinose (genes his colleagues isolated mutations at the C sequence that affected the expression of structural genes A, B, D, and E. In one set of experiments, they created 

###### Control of Gene Expression in Bacteria 497 

various genotypes at A and C and determined whether arabinose isomerase (the enzyme encoded by gene A) genotypes. Results from this experiment are shown in the following table, where a plus sign (+) indicates that sign (—) indicates that the enzyme was not synthesized. was produced in the presence or absence of arabinose (the substrate of arabinose isomerase) by cells with these the arabinose isomerase was synthesized and a minus 

- c. Propose an explanation for the small amount of enzyme E produced by genotype 3. 

- a. Is the regulator protein that binds to the operator of this operon a repressor (negative control) or an activator (positive control)? Explain your reasoning. 

- b. Are genes A, D, and E all under the control of operator O? Explain your reasoning. 

###### Section 16.3 

##### * e 4 1 Arabinose absent Arabinose AS = CAF = cA IC. AS = A: fe A Genotype ai 

###### Arabinose absent Arabinose present 

- a. On the basis of these results, is the C sequence an operator or a regulator gene? Explain your reasoning. 

- b. Do these experiments suggest that the arabinose operon is negatively or positively controlled? Explain your reasoning. 

- c. What type of mutation is C“? 

27. In E. coli, three structural genes (A, D, and E) encode \ enzymes A, D, and E, respectively. Sequence O is an ANALYSIS operator. The sequences are in the order O-A-D-E on the chromosome. The three enzymes encoded by A, D, and E catalyze the biosynthesis of valine. Mutations at the A, D, E, and O were isolated to study the production of enzymes A, D, and E when cellular levels of valine were low (T. Ramakrishnan and E. A. Adelberg. 1965. Journal of Bacteriology 89:654-660). Amounts of the enzymes produced by partial-diploid E. coli with various combinations of mutations are shown in the following table. 

#### Amount of enzyme produced Genotype E D A Le Dp A’ O'/ Se he eA 0) f 2 2.40 2.00 3.50 ROI AYO} Et Dt At OF pon E+ pt At ot 35.80 38.60 46.80 ik ATO] kD A OT; Bai A 1.80 1.00 47.00 4 0° 35.30 38.00 iL 1.70 EA BD An 2.38 38.00 46.70 

28. At which level of gene regulation shown in Figure 16.1 does attenuation occur? 

- *29. Listed in parts a through g are some mutations that were found in the 5’ UTR of the trp operon of E. coli. What will the most likely effect of each of these mutations be on the transcription of the trp structural genes? 

- a. A mutation that prevents the binding of the ribosome to the 5’ end of the mRNA 5’ UTR 

- b. A mutation that changes the Trp codons in region 1 of the mRNA 5’ UTR into codons for alanine 

- c. A mutation that creates a stop codon early in region 1 of the mRNA 5’ UTR 

- d. Deletions in region 2 of the mRNA 5’ UTR 

- e. Deletions in region 3 of the mRNA 5’ UTR f. Deletions in region 4 of the mRNA 5’ UTR 

- g. Deletion of the string of adenine nucleotides that follows region 4 in the 5’ UTR 

30. Some mutations in the trp 5’ UTR increase termination by the attenuator. Where might these mutations occur, and how might they affect the attenuator? 

31. Some of the mutations of the type mentioned in 

connect Problem 29 have an interesting property: they prevent the formation of the antiterminator that normally takes place when the tryptophan level is low. In one of these mutations, the AUG start codon for translation of the 5’ UTR has been deleted (see Chapter 15 for a discussion of start codons). How might this mutation prevent antitermination from taking place? 

###### Section 16.4 

- *32. Several examples of antisense RNA regulating translation in bacterial cells have been discovered. Molecular geneticists have also used antisense RNA to artificially control transcription in both bacterial and eukaryotic genes. If you wanted to inhibit the transcription of a bacterial gene with antisense RNA, what sequences might the antisense RNA contain? 

33. Which specific sequences in the 5’ UTR of the ompF mRNA do you think micF RNA binds? See Chapter 15 for information about ribosome binding and initiation of translation. 

###### 498 CHAPTER 16 

###### CHALLENGE QUESTION 

Section 16.3 

- 34, Would you expect to see attenuation in the Jac operon and other operons that control the metabolism of 

   - sugars? Why or why not? 

###### C2 ACTIVE LEARNING: THINK-PAIR-SHARE QUESTIONS 

###### a pA Introduction 

1. What are some advantages and disadvantages of using mathematical models to study biological processes such as the function of operons? 

###### Section 16.1 

2. What types of genes would you expect to be constitutive? 

###### Section 16.2 

3. Suppose that an operon that exhibited positive control was inducible. Would the regulator gene in this case produce an active or an inactive activator protein? What would most likely turn transcription on? What about an operon with positive control that was repressible? In this case, what would turn transcription off? Explain your reasoning. 

4. During the development of most mammals, when is lactose available for use by E. coli in the gut? How does the availability of lactose to E. coli in humans differ from that seen in other mammals? 

   - A strain of E. coli has the following genotypes at the lac operon, where I = regulator gene, P = promoter, O = operator, Z = (3-galactosidase gene, and Y = permease gene. The superscript~ indicates a wild-type allele, ‘ indicates a constitutive mutation, and ~ indicates a defective mutation. For each genotype, indicate whether the enzyme will be synthesized or not synthesized when lactose is present or absent by placing a+ for synthesis occurring and a — for synthesis not occurring in the appropriate blank. Explain your reasoning for each answer. 

###### Inducer (lactose) absent 

Inducer (lactose) present 

Genotype (-Galactosidase Permease (G-Galactosidase Permease a. lacI* lacP* lacO™ lacZ* lacY* b. JacI* lacP+ lacOS lacZ* lacY* €- JacI~ lacP* lacO* lacZ~ lacy* d. JacI~ lacP+ lacOt lacZ+ lacY+/ lacI* lacP~ lacOt lacZ* lacY~ €. lacI~ lacP* lacO‘ lacZ~ lacY*/ lacI* lacP* lacO* lacZ* lacyt+ f. JacI+ lacP~ lacO* lacZ* lacY~/ lacI~ lacP* lacO* lacZ~ lacy* 

Control of Gene Expression in Bacteria 

###### 499 

###### Section 16.3 

6. your reasoning. placing a check in each of the appropriate blanks. Share Indicate whether each of the following events occurs when tryptophan is high or when tryptophan is low by 

###### Event 

###### Tryptophan high Tryptophan low 

Ribosome does not stall at Trp codons 

Region 2 of the leader pairs with region 3 

Ribosome covers part of region 2 of leader 

Transcription is terminated before structural genes are transcribed 

- What would be the effect on tryptophan production of mutations in region 1 of the leader of the trp operon that changed the Trp codons to stop codons? Explain your reasoning. 

###### Section 16.4 

> 8. How might antisense RNAs be used as antibiotics? 

###### <i. ACTIVE LEARNING: CONCEPT MAPPING QUESTIONS 

###### Introduction 

- L Create a concept map that summarizes research showing that operons may decrease biochemical noise in prokaryotes. Include at least the following names, terms, and phrases: operons, prokaryotic genes, eukaryotic genes, lac operon, Jacob, Monod, genes transcribed together, biochemical noise, mathematical modeling, Igoshin, Ray, gene interaction in operons, genes that are actually found in operons. 

###### Section 16.1 

2. Draw a concept map that shows the relationships between the following terms: gene regulation, constitutive genes, structural genes, regulatory genes, regulatory elements. Include other terms in your map if needed. 

###### Section 16.3 

4. Summarize in the form of a concept map the process of attenuation in the trp operon. 

###### Section 16.4 

- oe Show the relationships between the following terms that represent structures located outside operons and their function in controlling expression of some bacterial genes: gene expression, bacterial enhancer, antisense RNA, RNA secondary structures, RNAmediated repression, increased transcription, selfcleavage, translation, ribozymes. 

###### Section 16.2 

- oe Summarize the parts of the Jac operon and how the lac operon controls the production of /3-galactosidase and permease. 

@) SaplingPlus Self-study tools that will help you practice what you've learned and reinforce this chapter's concepts are available online. Go to www.saplinglearning.com. 

‘ 

Ff 4 sin Rees . rg 

7 ; mt ra 7 - 

- Sitics ct’ Biles 

‘ — te Cebi By ‘ 7 a 

4 : = ~ 

a ome 

~, a = ¢ ~ n = . : —— ae —— _ = a é 7 7 Bite + lh eaay ait ie taal aan (phaser gare ap
