# Glossary

Source: https://archive.org/details/introduction-to-health-informatics-third-edition-ahima/page/n233/mode/2up

PDF pages: 435–478 (44). Text recovered by OCR (tesseract) because the PDF's own text layer is scrambled; expect recognition errors.

<!-- PDF page 435 -->

Frecictive analytics Uses Statistical moGeis and forecasting techniques tO identity

trends, correlation, and causation. Predictive analytics can be used to identify the
patients who will likely be readmitted to hospitals in the next 30 days by analyzing
their medical history.
Prescriptive analytics helps to identify the course of action to achieve something by
leveraging optimization and simulation algorithms to advise on possible outcomes.
For example, what is a more cost-effective way to manage patients at high risk for
readmission: at the hospital or at the patient's home?

417. PCA projects the high-dimensional input data into lower-dimensional data by
combining features. The data set thus gets smaller, with fewer important features.
Just like clustering is a grouping of the data set based on distance or proximity, you
could think of PCA as a partitioning of the variation in the data. It combines highly
correlated variables together to form a smaller data set. In other words, PCA extracts
the principal components of a data set to represent the most information in the
original data.

419. a. Regression

R? (R-squared) is the ratio of the sum of squares regression (SSpasression) and the sum
of squares total (SSz.,1). Sum of squares regression (SSpacression) Tepresents the total
variation of all the predicted values found on the regression line or plane from the
mean value of all the values of response variables. R? determines how close the data
fit the regression line with a range of 0 to 1. The closer the value is to 1, the better the
fit.
Here, ¥ is the predicted value, and y is actual value of the variable. 7 represents the
mean value of the variable.
Mean squared error (MSE) can be used to represent the cost associated with the
prediction. This measures difference between the true value and the predicted value.
When the linear regression model is trained using training data, the model with the
lowest MSE value is selected as the best model. MSE is always positive. A perfect
regression model will have zero MSE. A value closer to zero will represent better
quality of the regression model.
Mean absolute error (MAE) is similar to MSE. However, MAE takes the absolute
value of the sum of errors, rather than its squared sum, as in MSE. It is a more direct
representation of the regression error. Whereas MAE handles all errors equally, MSE
squares high prediction errors and applies a bigger penalty.

b.Classification
Accuracy
A general notion is that accuracy of a model can be used to evaluate the performance
of a machine learning model, but accuracy can be misleading in many cases. For
instance, in fraud detection or disease classification, a 90 percent accuracy may seem
positive, but it might not consider the proportion of false positives or false negatives.
Accuracy can be formulated as follows:
Precision
Precision or positive predictive value (PPV) is another evaluation metric for
classification models. Mathematically. it can be written as:

We use precision if the number of false positives is crucial.
Recall

Recall is another evaluation measure for classification models. Recall is also known
as sensitivity or true positive rate and is defined as follows:

<!-- PDF page 436 -->

ivecall 1S Used Wher false negatives are critical tO Ine application.

Specificity
Specificity is another common performance evaluation measure used for
classification models. It is formulated as:

Specificity or true negative rate gives the performance of the machine leaming
system in predicting the negative class. In other words, when the value of specificity
is high, it means that the system is good at predicting actual negative instances in the
data set. In the application of detecting spam emails. high specificity means the
system is good at correctly predicting spam emails correctly.

F1-Score

Fl-score combines both precision and recall. This could be done by taking the mean
of precision and recall.

As a harmonic mean penalizes extreme values, the Fl-score uses a harmonic mean
instead of averaging both values. In situations where precision is 1 and recall is 0. the
harmonic mean is 0. If we were to use an average of both values, though, it would be
0.5, which is not suitable for a classifier model with high precision and low recall.
Mathematically, F1l-score can be formulated as:

This can also be written as:

Area under the curve (AUC)

A receiver operating characteristic (ROC) curve can be used to evaluate the
performance of a classifier. Area under the curve (AUC) or area under the receiver
operating characteristic curve (AUROC) is the area under the ROC curve. AUC is
commonly used to compare the classification performance of multiple classifiers. An
AUC score of 1 is the ideal classifier.

Chapter 10 Review Exercises

dec

3.d

5.d

7.d

9. Answers will vary.
41. Answers will vary.
43. Answers will vary.

Chapter 11 Review Exercises

4.b
3.4
S.a

7. Have you identified the ePHI within your organization? This includes ePHI that you
create, receive, maintain, or transmit.
What are the external sources of ePHI? For example, do vendors or consultants
create, receive, maintain, or transmit ePHI?
What are the human, natural, and environmental threats to information systems that
contain ePHI?

<!-- PDF page 437 -->

wv. ocarcn if te news ale identity one recent natural Gisaster. vescrive the nature Of te
disaster, the damage to a healthcare facility, such as effects like power loss,
evacuation, health care services, record access. and so on.

Chapter 12 Review Exercises

4.¢g

3.d

5. An organization’s data governance strategy should be integrated with its information
govemance strategy. Information governance is the specification of decision rights
and an accountability framework to ensure appropriate behavior in the valuation,
creation, storage, use archiving, and deletion of information, whereas data
govemance is the overall administration, through clearly defined procedures and
plans, that assures the availability, integrity, security, and usability of the structured
and unstructured data available to an organization.

7. Student answers will vary and might address any of the governance principles, such
as the principles of accountability, transparency, integrity. protection, compliance,
availability, retention, or disposition.

Chapter 13 Review Exercises

dea

3.b

S.e

7. The AHIMA Standards of Ethical Coding. derived from the AHIMA Code of Ethics,
sets forth the values and standards of practice for coding professionals, which serve
as their guide for ethical decision-making. These standards direct coders to
accurately code diagnoses and procedures and refuse to incorrectly code for
increased reimbursement or other unethical reasons.

Chapter 14 Review Exercises

4.d

3.c

5. Delivering personalized communication about their healthcare. somewhat relevant to
their context; Connect with their peers by sharing and learning others experience
allows patients to find their community and reduce the feeling of isolation: Empower
health and healthcare clients to take ownership of their own health by allowing
personal health tracking and citizen-based reporting; Being able to find health-related
information ready to be accessed at their fingertips: Easily complete any health-
related financial transactions integrated as part of digital health solution

7. Mobile technology has a very high penetration and allow personalized intervention
to be delivered just in time and customized with the patient's context in mind.

9. A patient portal is usually a type of personal health record tethered to provider's
electronic health record. However, personal health record can also be a stand-alone
system that is managed by the patient themselves.

<!-- PDF page 438 -->

Chapter To Review Exercises

4. Informatics is a discipline that is applicable to many different fields in healthcare.
Public health informatics is an area of practice within the field of health informatics.
The CDC defines public health informatics as the systematic application of
knowledge about systems that capture. manage, analyze. and use information to
improve population-level health outcomes. The field of public health informatics
focuses on the application of informatics in public health areas. such as surveillance,
prevention, preparedness, and health promotion.

3. Student answers may vary as long as students discuss any one of the 10 essential
services for public health. Students should also provide rationale and support for
their answer.

5. The CDC maintains several value sets in a system called the Public Health
Information Network's Vocabulary Access and Distribution System (PHIN VADS).
The PHIN VADS is a web-based vocabulary system that provides a standard
vocabulary to the CDC and its public health partners in one place. There are
currently 215 code systems, 1,944 value sets, 103 views, and more than 5 million
concepts in the PHIN VADS. This system is a key component in supporting the
development and deployment of standards-based public health information systems.

7. An infodemic has been defined as too much information, including false or
misleading information in digital and physical environments during a disease
outbreak. Infodemics lead to confusion and risky behaviors that can affect
individuals’ health, lead to mistrust in public authorities, and undermine the public
health response. Infodemic management refers to the systematic use of risk-based
and evidence-based analysis of data to manage the infodemic and reduce its impact
on health behaviors during pandemics and epidemics. This is of particular concern
today in the wake of the COVID-19 pandemic. The goals of infodemic management
are to listen to community concerns and questions, promote understanding of risk
and health expert advice. build resilience to misinformation, and engage and
empower communities to take positive actions.

9. Public health surveillance has been defined as the systematic, ongoing collection,
management, analysis, and interpretation of data followed by the dissemination of
these data to public health programs to stimulate public health action. Surveillance of
public health data such as nationally notifiable diseases is mandated at all levels to
monitor, control, and prevent the spread of diseases.

Chapter 16 Review Exercises

4.b

3.c

5. NIST

7. Possible answer:

HI programs covers all topics in health informatics while certificate programs focus
on specific issue or requirement in health informatics, such as Cybersecurity or
Advanced data science (machine learning. AI. etc.).

9. Possible answers:

Real-time data checking, monitoring, and recording vital signs or other measures,
which are important for healthcare and to determine when intervention is needed.

<!-- PDF page 439 -->

fArtificial intelligence (eit), Wilich 1s 4 Migh-ieve: information technology used if
developing machines that imitate human qualities such as learning and reasoning
(ORACLE 2022).

Gamifying/gamification. which is “the process of adding games or game-like
elements to something (as a task) so as to encourage participation” (2010) (Yu-Kai
Chou 2022).

Holographic data input where screens and keyboards can be projected on the wall or
on a table for ease and accessibility in the clinical setting.

Multifunctional radiology. which is projected to have the ability to detect many
symptoms, biomarkers, and medical problems at one time and is predicted to include
imaging techniques and personalized diagnostics with interventions in real-time.

In silico clinical trials that allow small microchips to be used as models of human
cells, organs, or systems for simulation testing rather than the long and expensive
traditional clinical trials.

Genomics and the Human Genome Project that substantiated the concept of
personalized medicine with tailored therapy and tailored drugs.

Digestible sensors that function like a thin e-skin to transmit information.

Real-time diagnostics and Wearable Devices for Personal health monitoring in real-
time.

MetaVerse that allow a combination of leveraging virtual reality (VR) and
augmented reality (AR) technology to operate in virtual spaces.

<!-- PDF page 440 -->

Access:

The right to inspect and obtain a copy of protected health information about the
individual in a designated record set. for as long as the protected health information is
maintained in the designated record set

Accountable Care Organization (ACO):

An organization of healthcare providers accountable for the quality, cost, and overall care
of Medicare beneficiaries who are assigned and enrolled in the traditional fee-for-service
program

Accounting of disclosures:

A listing of all of the disclosures made outside of the entity holding the protected health
information

Accreditation Standards Committee X12 (ASC X12):

Committee accredited by ANSI responsible for the development and maintenance of EDI
standards for many industries. The ASC “X12N”™ is the subcommittee of ASC X12
responsible for the EDI health insurance administrative transactions such as 837
Institutional Health Care Claim and 835 Professional Health Care Claim forms (NIST
2011)

Addressable implementation specifications:
Standards under the HIPAA Security Rule that should be implemented unless an
organization determines that the specification is not reasonable and appropriate. If this is
the case, then the organization must document why it is not reasonable and appropriate
and adopt an equivalent measure if it is reasonable and appropriate to do so

Ad hoc standards:

Standards established by a group of stakeholders without a formal adoption process
Administrative safeguards:

Administrative actions such as policies and procedures and documentation retention to
manage the selection, development, implementation, and maintenance of security
measures to protect electronic protected health information and manage the conduct of
the covered entity's or business associate's workforce in relation to the protection of that
information

Administrative simplification:

The category of provisions in Title II of HIPAA. in addition to the HIPAA Privacy,

Security, and Enforcement Rules, Title II or the HIPAA Administrative Simplification
Rule also includes rules and standards for transactions and code sets, and identifier
standards for employers and providers

Aggregated health information exchange (HIE):

<!-- PDF page 441 -->

Combines ail of the Gata into a centralized repository with a -vir'l or record locator
service. The different HIE participants query, or send a request to, the repository to obtain
demographic, clinical, or other information

Alert fatigue:

A commonly observed condition among physicians overwhelmed with large numbers to
clinically insignificant alerts, thus causing them to “tune out’ and potentially miss an

important drug—drug or drug allergy alert

Alternate hypothesis:

A hypothesis that states that there is an association between independent and dependent
variables

AMA Tools for Transactions and Code Set Standards:

Provides standards for the electronic exchange of protected health information, for
compliance with HIPAA

Ambient intelligence:

When numerous objects operate together in harmony

American National Standards Institute (ANSI):

The US representative to the International Organization for Standardization (ISO)
American Recovery and Reinvestment Act (ARRA):

An economic stimulus bill created to help the United States recover from the downturn of
the economy with a total amount of $787 billion allocated to the recovery

American Society for Testing and Materials (ASTM) on Computerized System Standards for HIT:
Provides procedures for the development, implementation, utilization, and maintenance
of health information systems. Specifies data dictionary definitions to support other
standards programs

ANOVA:

Test to compare two or more means to determine if they are equal or different

Any and all records:

A phrase frequently used by attorneys in the discovery phase of a legal proceeding.
Subpoena-based requests containing this phrase may create a situation where the record
custodian or provider's legal counsel can work to limit the records disclosed to those
defined by a particular healthcare entity's legal health record. Typically, this is only
during a subpoena phase, unless the information is legally privileged or similarly
protected; the discovery phase of litigation probably can be used to request any and all
relevant materials

Application service provider (ASP):

A third-party service company that delivers, manages, and remotely hosts standardized
applications software via a network through an outsourcing contract based on fixed,
monthly usage, or transaction-based pricing

Applied research:

Type of research that focuses on the use of scientific theories to improve actual practice,
as in medical research applied to the treatment of patients

Architectural models:

A framework or structure for the flow of data and information within information

Archival system:

A database containing historical copies saved at a particular point in time and used later
to recover and restore the information in a database system

<!-- PDF page 442 -->

saat oe
Chronological record of electronic system(s) activities that enables the reconstruction,
review, and examination of the sequence of events surrounding or leading to each event
or transaction from its beginning to its end. Includes who performed what event and when
it occurred

Authorization:

Must be obtained under the HIPAA Privacy Rule for the disclosure of PHI unless the PHI
meets an exception stated in the Privacy Rule where an authorization is not required. The
authorization must be written in plain language and must contain certain core elements,
one of which is a statement that specifies that an authorization is signed

Autonomy:

Core ethical principle centered on the individual's right to self-determination that
includes respect for the individual; in clinical applications, the patient's right to determine
what does or does not happen to him or her in terms of healthcare

Availability:

Under the HIPAA Security Rule, the concept of ensuring electronic protected health
information can be accessed as needed by authorized users. Encompassed in the concept
of availability are many safeguards such as the data backup and storage specification
Backup:

The process of maintaining a copy of all software and data for use in the case that the
primary source becomes compromised

Basic research:

A type of research that focuses on the development and refinement of theories
Beneficence:

A legal term that means promoting good for others or providing services that benefit
others, such as releasing health information that will help a patient receive care or will
ensure payment for services received

Big data:

“High-volume, high-velocity and high-variety information assets that demand cost-
effective. innovative forms of information processing for enhanced insight and decision
making” (Gartner 2016)

Biomedical informatics:

Incorporates a core set of methodologies that are applicable for managing data.
information, and knowledge across the translational medicine continuum, from bench
biology to clinical care and research to public health

Blue Button:

A big, virtual button on existing patient portals in order to give patients access to their
health information

Breach:

The acquisition, access, use, or disclosure of protected health information in a manner not
permitted, which compromises the security or privacy of the protected health information
Break the glass:

A method that allows users to access data that they may not otherwise be allowed to
access. The users are alerted in advance that their actions are being monitored giving
them an opportunity to halt their actions, if inappropriate

Broad network access:

<!-- PDF page 443 -->

Any capabilities available over the network can be accessed Dy a wide variety of interface
devices (laptops, smart phones, and so on) using standard mechanisms

Business associate (BA):

All entities that are not members of the workforce. but are providing a service or
performing a task on behalf of a covered entity with the expectation or possibility that
they will have access to protected health information

Business associate agreement (BAA):

Clearly documents the requirements of the business associate “to implement
administrative, physical, and technical safeguards that reasonably and appropriately
protect the confidentiality, integrity, and availability of the PHI that it creates, receives,
maintains, or transmits on behalf of the covered entity” (45 CFR 164.308(b)(1) and
164.314)

Business continuity planning (BCP):

Includes the recovery and use of the technology as in disaster recovery planning as well
as the ability of the organization to continue the processes required for ongoing business
operations. Sometimes requires operational procedures in the absence of information
technology

Business impact analysis:

A method for evaluating and prioritizing the risks that face a business. The goal of the
business impact analysis is to identify any gaps in current recovery capability and to
develop a strategy for meeting the identified recovery time and recovery point objectives
Cardinality:

Describes the relationship between two data tables by referring to the number of elements
in each table of a database

Categorical data:

Data elements that represent mutually exclusive categories or labels

Cause and effect:

Where researcher can state with some confidence that the variable under study caused, or
did not cause, the effect under study

Central Authority Platform (CAP):

Allows any or all of the classification and terminology coding systems to be used to
capture and exchange clinical data

Centralized:

A system in which the systems processing functions occur on a single computer
Certification:

An evaluation performed to establish the extent to which a particular computer system,
network design. or application implementation meets a prespecified set of requirements
Certification Commission for Health Information Technology (CCHIT):

An industry-wide initiative engaging a diverse group of stakeholders in a voluntary,
consensus-based process that began certifying EHRs in 2006

Characteristics of data quality:

Part of the Data Quality Management Model from AHIMA. The 10 characteristics are
accessibility, accuracy, consistency, comprehensiveness, currency, definition, granularity.
relevancy, precision, and timeliness

Chief clinical information officer (CCIO):

<!-- PDF page 444 -->

semior manager who provides nursing leadership for nurses. physicians. anc other
clinicians for leadership in using information systems for the delivery of care, education,
and research

Chief information officer (CIO):

A senior manager responsible for the overall management of information resources in an
organization

Chief knowledge officer (CKO):

The person who oversees the entire knowledge acquisition, storage, and dissemination
process and identifies subject matter experts to help capture and organize the
organization's knowledge assets

Chief medical information officer (CMIO):

An emerging position, typically a physician with medical informatics training that
provides physician leadership and direction in the deployment of clinical applications in
healthcare organizations

Chief nursing informatics officer (CNIO):

A position emerging in larger healthcare facilities and organizations. The typical
responsibilities in this position are related to the implementation and utilization of HIT
systems for clinical care

Civil penalties:

Generally fines or money damages used to sanction violators

Classification system:

A system that arranges or organizes like or related entities for easy retrieval
Client-server:

A network distribution method that involves multiple servers dedicated to different
functions with workstations running the application and retrieving data from a server as
needed

Clinical analytics:

Mining discrete patient healthcare data such as laboratory results, medication, and
genetics to make clinical decisions or to aid in translating data for research or further
healthcare treatment

Clinical data repository (CDR):

A central database that focuses on clinical information

Clinical data warehouse:

Snapshots of a variety of clinical databases found throughout a healthcare organization
that are combined for the purpose of reporting and analysis

Clinical decision making:

The process of utilizing information to formulate a diagnosis

Clinical decision support (CDS):

The process in which individual data elements are represented in the computer by a
special code to be used in making comparisons, trending results, and supplying clinical
reminders and alerts

Clinical decision support system (CDSS):

A special subcategory of clinical information systems that is designed to help healthcare
providers make knowledge-based clinical decisions

Clinical documentation:

The functionality of electronic capture of clinical notes

<!-- PDF page 445 -->

VERSE SEUSS Se
Part of the biomedical continuum. It is focused on information systems to ensure that they
support patient care that is safe, efficient, effective, timely, patient-centered, and
equitable. Also, the scientific study of patient care. clinical research, and medical
education and the effective use of information to support these activities, establish
standards. and set policy

Clinical information systems (CIS):

Systems designed to facilitate the management of the activities of various clinical
departments and to provide electronic charge capture and results reporting

Clinical outcomes assessment:

“Measures the actual outcomes of patient care and service against predetermined criteria
(expected outcomes), based on the premise that care is delivered to bring about certain
results.” Also referred to as outcomes analysis (ONC 2012. 19)

Clinical phenotyping:

Determining which observable characteristics are applicable for a given subset of patients
Cloud computing:

A model for enabling ubiquitous, convenient, on-demand network access to a shared pool
of configurable computing resources (such as networks, servers. storage, applications,
and services) that can be rapidly provisioned and released with minimal management
effort or service provider interaction

Code set:

Any set of codes used to encode data elements, such as tables of terms, medical concepts.
medical diagnostic codes, or medical procedure codes. A code set includes the codes and
the descriptors of the codes

Cold site:

A type of data backup facility. Equipment must be brought in, but the site is powered and
secure. This is much less expensive than other options, but could take up to a month to
operationalize

Column-delimited data:

A flat file database format where information is stored in text files as columns of data.
The data must be accompanied by documentation that lists the order and position of the
variables so that the data may be interpreted

Comma-separated values (CSV):

A flat file database format where fields are delimited by a comma. May include the
variable names in the first row. If not, then they require documentation to identify the
variables in each position

Community cloud:

This cloud is supported for use by a community of users who share a trait. such as
security needs, in common. One or more of the community may own and operate the
cloud, or it may be operated by a third party or a combination of the two. A healthcare
example of a community cloud might be the data infrastructure needed for an
Accountable Care Organization or that required by a health information exchange
Comparable and consistent:

Data that has been normalized or transformed so that they conform to the designated
standards

Comparative effectiveness research (CER):

<!-- PDF page 446 -->

esearch that generates and synthesizes evidence that compares the benefits and harms or
alternative methods to prevent, diagnose, treat, and monitor a clinical condition, or to
improve the delivery of care

Computer-aided diagnosis (CAD):

The incorporation of computer images with aspects of artificial intelligence to detect and
identify potential disease factors

Computer-assisted coding (CAC):

Software that extracts and translates transcribed or computer-generated free-text data into
diagnosis and procedural codes for billing and coding purposes

Computer-based patient record (CPR):

A historical term for an electronic patient record that provides complete and accurate
data, alerts. reminders, clinical decision support, links to medical knowledge, and other
aids

Computer literate:

Having sufficient knowledge and skill to be able to use computers: familiar with the
operations of a computer

Computerized provider (physician) order entry (CPOE):

Applications that allow providers to write orders for medications or other treatments and
transmit them electronically

Computers-on-wheels (COWS):

Self-contained rolling carts containing a computer for access to the EHR on each unit
Concept:

An idea or unique unit of knowledge or thought created by a unique combination of
characteristics

Concept identification:

A text processing method that maps the text to standardized concepts using clinical
terminologies

Concurrent processes:

Processes that run simultaneously and access shared resources such as databases
Confidentiality:

A legal and ethical concept that establishes the healthcare provider's responsibility for
protecting health records and other personal and private information from unauthorized
use or disclosure. In the context of the HIPAA Security Rule, it means that electronic
health information is accessible only by authorized people and processes

Consensus standards:

Standards are those that are developed through a formal process of comment and
feedback by interested stakeholders

Consolidated Health Informatics (CHI):

The initiative to adopt existing health information interoperability standards throughout
all federal agencies

Consumer:
A person who purchases goods and services for personal use

Consumer informatics:

The focus is on the interest of the consumer. A goal is to support and inform consumers to
facilitate the management of and participation in their own care

<!-- PDF page 447 -->

Ven eves Case
Numerical data where there is an equal interval between the data points

Control Authority Platform (CAP):

Allows any or all of the classification and terminology coding systems to be used to
capture and exchange clinical data

Control group:

A comparison study group whose members do not undergo the treatment under study
Correlational research:

A design of research that determines the existence and degree of relationships among
factors

Cost of ownership:

A benefit of cloud computing. Using cloud computing can be more cost effective than
maintaining a server on-site. Additional savings may be realized by reducing the number
of employees and contractors needed for server maintenance, legacy system conversions,
and upgrades

Covered entity (CE):

A healthcare provider, health plan, or healthcare clearinghouse that transmits health
information in electronic form in connection with healthcare transactions

Criminal penalties:

A fine or imprisonment, whether suspended or not

Crosstabs:

Serve to highlight any errors where there is an expected or explicit relationship between
two data elements

C-suite:

Executive management, such as the chief operating officer (COO), chief information
officer (CIO), and so on

Dashboard:

Reports of process measures to help leaders follow progress to assist with strategic
planning

Data:

The dates, numbers. images, symbols, letters. and words that represent basic facts and
observations about people. processes, measurements, and conditions

Data analysis:

The science of examining raw data with the purpose of drawing conclusions about that
information. It includes data mining, machine language, development of models, and
statistical measurements. Analytics can be descriptive, predictive, or prescriptive

Data cleaning:

Sometimes termed data scrubbing, this involves examining the data thoroughly to detect
wrong or inconsistent data

Data consolidation:

A process for bringing together and summarizing large amounts of data and/or data from
multiple sources

Data dictionary:

A tool that provides metadata or information about data

Data flow diagram:

<!-- PDF page 448 -->

A. method to map Out a Gata model: it maps out the Gatabase s boundary and scope

Data governance:

Making decisions and exercising authority for data-related matters; establishing a culture
where quality data is obtained and valued to drive the business

Data-interchange standards:

Establish the means by which a sender transmits or communicates data or information to
a receiver (also known as transaction standards)

Data liquidity:

The ubiquitous sharing of healthcare data and information

Data mapping:

The process of associating concepts or terms from one coding system to concepts or
terms in another coding system and defining their equivalence in accordance with

a documented rationale and a given purpose

Data mart:

Well-organized user-centered searchable databases that contain information drawn from a
data warehouse to meet the users needs. It is designed to hold the data that the department
requires and is stored according to the users’ specific needs

Data mining:

The process of extracting and analyzing large volumes of data from a database in order to
find patterns in the data

Data model:

A representation of the data to be stored in a database and the relationships between the
tables and data fields

Data Quality Management Model:

A model presented by AHIMA covering the different processes of data handling during
which data quality should be addressed. The data handling processes are categorized as
application, collection, warehousing, and analysis

Data retrieval:

Process of obtaining data from a healthcare database

Data segmentation:

Can be used to tag patient information so that selected portions of the record can be
shared

Data set standards:

Established to assist in the tracking and understanding of important events such as births,
deaths, hospital discharges, and so on. Such standards establish the data elements or data
variables to be collected and define each data element

Data standards:

Standards may be related to the data set, such as the data elements specified for the
Uniform Hospital Discharge Data Set. or the allowable data values. such as a selection
list being provided for the address data element of State. Standards such as the allowable
data elements within a data set, the definitions of the different data elements, or the
allowable data values, which constrain the data that can be entered into a field, ensure
that the data are as accurate as possible

Data table:

Grouping of data organized with records or rows and fields or columns

Data visualization:

<!-- PDF page 449 -->

ihe representation of Gata pictorially with graphs and other visual displays

Data warehouse:

A database that makes it possible to access data from multiple databases and combine the
results into a single query and reporting interface

Database:

A collection of data tables

Database management system (DBMS):

A system installed locally on each machine that is designed to keep track of data locations
and coordinate data modifications: creates and maintains a database. Provides a method
for adding or deleting data and also supports methods to extract data for reporting

De facto standards:

Standards that have evolved over time to become universally used without a government
or other mandate

Decentralized:

A system in which the processing functions are split or distributed, among one or more
machines in the network system

Decision analysis:

A systematic approach to decision making under conditions of imperfect knowledge:

a practical application of probability theory that is used to calculate the optimal strategy
from among a series of alternative strategies

Decision support database:

A common example of a clinical data warehouse. These databases are found in many
healthcare entities and may include claims data, financial data, and quality data combined
in one database to support both internal and extemal reporting

Decision support systems (DSS):

A computer-based system that gathers data from a variety of sources and assists in
providing structure to the data by using various analytical models and visual tools in
order to facilitate and improve the ultimate outcome in decision-making tasks associated
with nonroutine and nonrepetitive problems

Deidentified health information:

Health information that neither identifies nor provides a reasonable basis to identify an
individual

Dependability:

A benefit of cloud computing. The cloud is up and running 24 hours a day, 7 days a week,
every day of the year, which ensures access to much-needed items such as business
applications. financial data, and help desk personnel

Dependent variable:

A measurable variable in a research study that depends on an independent variable
Descriptive research:

A type of research that determines and reports the current status of topics and subjects
Descriptive statistics:

A set of statistical techniques used to describe data such as means, frequency
distributions, and standard deviations; statistical information that describes the
characteristics of a specific group or a population

Designated Record Set:

<!-- PDF page 450 -->

44 group of records maintained by or for a covered entity that is (1) the medical recorcs
and billing records about individuals maintained by or for a covered health care provider:
(2) the enrollment, payment, claims adjudication, and case or medical management record
systems maintained by or for a health plan: or (3) used, in whole or in part, by or for the
covered entity to make decisions about individuals

Diagram 0:

A data flow diagram expanding on the context diagram and adding details regarding the
data tables and their relationships

Digital Imaging Communication in Medicine (DICOM):

A standard that promotes a digital image communications format and picture archive and
communications systems for use with digital images

Digital immigrant:

An individual who lived before the advent of the digital age but has adapted more or less
to the digital age

Digital native:

A person who has only known a world of digital toys and tools

Disaster recovery planning (DRP):

Defines the resources, actions, tasks, and data required to manage the business recovery
process in the event of a physical disaster

Disclosure:

The output and release upon request of appropriate health record documents

Discrete data:

Data elements that represent mutually exclusive categories or labels

Disease management:

Emphasizes the provider—patient relationship in the development and execution of the
plan of care, prevention strategies using evidence-based guidelines to limit complications
and exacerbations, and evaluation based on outcomes that support improved overall
health

Distributed system:

A collection of independent computers connected through a network and managed by
system software that enables the computers to coordinate their activities and to share
system resources such that the users perceive the system as a single, integrated system
Document and data nonrepudiation:

Characteristics that defend against charges questioning the integrity of data or documents.
They delineate the methods by which the data are maintained in an accurate form after
their creation, free of unauthorized changes, modifications, updates, or similar changes
Double-blind study:

A type of clinical trial conducted with strict procedures for randomization in which
neither researcher nor subject knows whether the subject is in the control group or the
experimental group

eDiscovery:

The process of discovering what parts of the patient’s records may be used for litigation
or further legal proceedings. It is an opportunity for opposing counsel to obtain relevant
information. It is named to reflect an emphasis on electronic records: however, paper—
electronic hybrids may also be included

e-Health:

<!-- PDF page 451 -->

An emerging field at the intersection of medical informatics. public heaith. and Ousiness.
referring to health services and information delivered or enhanced through the Internet
and related technologies

e-Health literacy:

The ability to seek, find, understand, and appraise health information from electronic
sources and apply the knowledge gained to addressing or solving a health problem
Electronic document management system (EDMS):

Utilized to manage the plethora of electronically stored images and documents

Electronic media:

(1) Electronic storage material on which data is or may be recorded electronically,
including, for example. devices in computers (hard drives) and any removable or
transportable digital memory medium, such as magnetic tape or disk, optical disk, or
digital memory card: (2) transmission media used to exchange information already in
electronic storage media. Transmission media include, for example, the Internet, extranet
or intranet, leased lines, dial-up lines, private networks, and the physical movement of
removable or transportable electronic storage media

Electronic medical record (EMR):

An electronic record of health-related information on an individual that can be created,
gathered, managed, and consulted by authorized clinicians and staff within a single
healthcare organization

Electronic medication administration records (EMAR):

Use of technology and bar coding to track medications from when ordered to when given
to the patient

Electronic patient portals:

Provide access to personal health information from a patient’s healthcare organization.
These portals provide patients with opportunities to view results of exams and treatment,
and also provide alerts for preventive care

Electronic protected health information (ePHI):

Individually identifiable health information that is transmitted by electronic media or
maintained in electronic media

Encryption:

The process of transforming text into an unintelligible string of characters that can be
transmitted via communications media with a high degree of security and then decrypted
when it reaches a secure destination

Entity relationship diagram (ERD):

Displays the relationship between tables in a relational database

Episode of care:

The specific instance of a condition or illness with a defined time frame with the
beginning and ending times of care identified

e-Prescribing:

Allows practitioners to use electronic devices to write and submit prescription orders
directly to a participating pharmacy rather than faxing or providing the patient with a
written prescription that must then be taken to the pharmacy

Equivalence:

In a data mapping, determined by the distribution of map relationships for a given map

Ergonomics:

<!-- PDF page 452 -->

A. aiscipline of functionai design associated with the employee in relationship to nis or
her work environment, including equipment, workstation, and office furniture adaptation
to accommodate the employee's unique physical requirements so as to facilitate efficacy
of work functions

Ethics:

A field of study that deals with moral principles, theories, and values; in healthcare, a
formal decision-making process for dealing with the competing perspectives and
obligations of the people who have an interest in a common problem

Evidence-based medicine:

The use of the current best evidence in making clinical decisions about the care of
individual patients by integrating individual clinical expertise with the best available
clinical evidence from systematic research

Experimental research:

(1) A research design used to establish cause and effect; (2) A controlled investigation in
which subjects are assigned randomly to groups that experience carefully controlled
interventions that are manipulated by the experimenter according to a strict protocol: Also
called experimental study

Export:
To get the data out of one system

Expressivi

How well a note conveys the patient’s and provider's impressions, reasoning, and thought
process: level of concem; and uncertainty to those subsequently reviewing the note

Extended or Enhanced Entity Relationship (EER):

A “languages” associated with information modeling. began as entity relationship
diagramming, it is useful for those who process data better visually

External validity:
An attribute of a study's design that allows its findings to be applied to other groups
Extract, transform, and load (ETL):

Process of exporting the data from the data source, mapping the data to the data
destination and importing the data into the destination data warehouse

Fault tolerant:

Systems that are highly available and remain in operation even when hardware, software.
or network failures occur

Federal Rules of Civil Procedure (FRCP):

The guidelines that govern the procedures for civil trials

Federal Rules of Evidence (FRE):

Govems what and how electronic records may be used and the roles of record
custodianship for purposes of evidence in a trial

Federated health information exchange (HIE):

Designed as provider-to-provider networks using the Intemet for connectivity, with no
central repository of data. A central entity maintains the master patient index or record
locator service, which is used to determine where patients have been treated previously
and where their health information might exist

Field:

Data elements representing attributes of the information being collected

Field studies:

<!-- PDF page 453 -->

iesearch Gone outside the laboratory or place of work

File Server:

A distribution method where the system runs entirely on the end user’s workstation and
transfers entire files

Firewall:

Monitors and controls all communication into and out of an intranet. It is implemented by
a set of processes that act as a gateway to a network applying the organizational security
policy

Fiat file:

A text file, usually delimited by a comma or tab, with one record found on each row. It
has only one table of data

Forecasting:

To calculate or predict some future event or condition through study and analysis of
available pertinent data

Foreign key:

A variable in one table that is a primary key in another table

Forward maps:

Those that map from an older source code or data set to a newer target code or data set
Frequency:

The number of times that a particular observation or value occurs in a data set
Functional genomics:

Studies for genomics include learning the pattern of genes under certain conditions
Functionality:

An aspect of an EHR that should be evaluated. It addresses the features of the EHR
product, including patient encounter documentation, automating and facilitating office
workflow, decision support during patient encounters, and reporting that supports care
management and template customization

Future-proofing:

A benefit of cloud computing. Computer hardware, software, and networking solutions
begin their move toward obsolescence almost as soon as they are implemented, which can
be costly. Cloud computing moves the cost of updating certain parts of the technology
from the customer to the cloud provider, a substantial benefit given the rapid pace of the
growth of the Internet and other technologies

Genetic Information Nondiscrimination Act of 2008 (GINA):

This law, which took effect in 2009, provides the legal standard to be followed for the
collection, use, and disclosure of genetic information: it was enacted to prohibit
discrimination based on genetic information for health coverage and employment

Genetics informatics:

Specific to the use of genome sequence data along with computer capabilities and
statistical methods to obtain biological information

Genome:
All the genetic information present in a given organism

Genomics:

A branch of biotechnology concerned with the genetic mapping and DNA sequencing of
sets of genes or the complete genomes of selected organisms

<!-- PDF page 454 -->

VOUS eat awa.
Standards that are specified or established by the government for certain purposes
Hacker ethics:

Refers to the hackers’ beliefs that restrictions on data are objectionable, and that
technology is a tool that should be used to perform hands-on actions that make
nonhackers’ private data publicly accessible while protecting the hacker's personal
privacy

Hard disk:

The permanent memory of a computer that stores installed application software, files
created by the user, and the operating system

Health:

The state of being free from illness or injury

Health and Medicine Division (HMD):

(Formerly Institute of Medicine) An independent, nonprofit organization that works
outside of government to provide unbiased and authoritative advice to decision makers
and the public (IOM 2016)

Health informatics:

The field of information science concerned with the management of all aspects of health
data and information through the application of computers and computer technologies
Health Information and Management Systems Society (HIMSS):

A cause-based not-for-profit organization exclusively focused on providing global
leadership for the optimal use of IT and management systems for the betterment of
healthcare. The HIMSS mission is to lead healthcare transformation through the effective
use of health information technology

Health Information Exchange (HIE):

As a noun, HIE refers to an organization that supports, oversees, or governs the exchange
of health-related information among organizations according to nationally recognized
standards. As a verb, health information exchange refers to the actual exchange of health
information electronically between providers and others with the same level of
interoperability, such as labs and pharmacies

Health information system (HIS):

A set of components and procedures organized with the objective of generating
information that improves healthcare management decisions at all levels of the health
system

Health information technology (HIT):

The technical aspects of processing health data and records including classification and
coding, abstracting, registry development, and storage

Health Information Technology for Economic and Clinical Health (HITECH) Act:

One part of ARRA. Designated funding to modernize the healthcare system by promoting
and expanding the adoption of health information technology. HITECH provided

$20 billion in Medicare and Medicaid incentive payments to physicians and hospitals for
meaningful use of EHRs and $2.6 billion to support ONC initiatives

Health Insurance Portability and Accountability Act (HIPAA):

Legislation that addresses standards for transactions and code sets for electronic exchange
of health-related information to perform billing or administrative functions; standards for
terminologies related to medications including the Food and Drug Administration's
names and codes for ingredients. manufactured dosage forms, drug products. and

<!-- PDF page 455 -->

medication packages: and additional stancards for privacy and security of patient
information

Health IT Standards Committee:

An official federal advisory committee established by the Health Information Technology
for Economic and Clinical Health (HITECH) Act enacted as part of the American
Recovery and Reinvestment Act (ARRA) of 2009. The committee makes
recommendations to the National Coordinator for Health IT on standards, implementation
specifications, and certification criteria for the electronic exchange and use of health
information

Health Level 7 (HL7):

An international organization of healthcare professionals dedicated to creating standards
for the exchange, management, and integration of electronic information

Health literacy:

The degree to which individuals have the capacity to obtain, process, and understand
basic health information and services needed to make appropriate health decisions

Health plan:

An individual or group plan that provides, or pays the cost of, medical care

Healthcare clearinghouse:

A public or private entity, including a billing service, repricing company, community
health management information system, or community health information system, and
value-added networks and switches. that do either of the following functions: (1)
processes or facilitates the processing of health information received from another entity
in a nonstandard format or containing nonstandard data content into standard data
elements or a standard transaction; (2) receives a standard transaction from another entity
and processes or facilitates the processing of health information into nonstandard format
or nonstandard data content for the receiving entity

Healthcare code sets:

Any set of codes used for encoding data elements, such as tables of terms, medical
concepts, medical diagnostic codes, or medical procedure codes

Healthcare Common Procedure Coding System (HCPCS):

Consists of two levels or systems. Level I is CPT, a large. well-curated catalog of clinical
and surgical procedures maintained by the American Medical Association as a proprietary
and copyrighted resource. Level II of the HCPCS is maintained by CMS. CMS creates
and administers the Level II HCPCS codes as alphanumeric identifiers for products,
supplies, and services not included in CPT

Healthcare provider:

Any person or organization who furnishes, bills, or is paid for healthcare in the normal
course of business

HIPAA Enforcement Rule:

45 CFR 160, subparts C, D, and E. This rule spells out the authority of the Office for
Civil Rights (OCR) related to the enforcement of the HIPAA Privacy and Security Rules

Historical research:

A research design used to investigate past events
HIT Policy Committee:
A federal advisory committee established under the HITECH Act

Hot site:

<!-- PDF page 456 -->

4. type of data backup facility for critical applications and operations. which can be online
within hours. This option is the most expensive

Human Gene Nomenclature (HUGN):

A system for exchanging information regarding the role of genes in biomedical research
in the federal health sector

Hybrid cloud:

This consists of two totally separate cloud infrastructures (private, community, or public)
that are unique. but share standardized or proprietary technology facilitating data and
application portability

Hybrid (health) record:

A type of patient record that is maintained in both paper and electronic formats. It may be
part of a mixture of paper and electronic or multiple electronic systems that do not
communicate or are not logically architected for record management

Hypertext markup language (HTML):

A standardized computer language that allows the electronic transfer of information and
communications among many different information systems

Hypothesis:

A statement that describes a research question in measurable terms

Imaging informatics:

Synonymous with radiology informatics or medical imaging informatics, it utilizes the
radiology information gathered from individual patients to enhance patient care by
finding ways to efficiently and reliably use the collected data

Import:

Brings in data from other systems or databases

Imputation:

A process that uses special statistical methods to provide missing values in data records.
Imputation methods must be described fully and imputed values clearly labeled
Independent variable:

The factors in experimental research that researchers manipulate directly

Inferential statistics:

(1) Statistics that are used to make inferences from a smaller group of data to a large one:
(2) A set of statistical techniques that allows researchers to make generalizations about a
population’s characteristics (parameters) on the basis of a sample’s characteristics
Informaticist:

Individuals in a field of study (informatics) that focuses on the use of technology to
improve access to, and utilization of, information

Informatics:

Using technology to acquire, manage, maintain, and use information as a basis for the
plethora of decisions that must be made in a cost-effective manner. Also, the study of
collecting. organizing, storing, and using electronic information

Information governance:

The accountability framework and decision rights to achieve enterprise information
management (EIM). IG is the responsibility of executive leadership for developing and
driving the IG strategy throughout the organization. IG encompasses both data
governance (DG) and information technology governance (ITG)

Information infrastructure:

<!-- PDF page 457 -->

Frocessing. tools. and technologies to support the creation. use. transport. ana storage or
information

Infrastructure as a service (IaaS):

This is the most minimal level of cloud computing where the infrastructure is provided.
but the consumer controls the operating systems, storage, and applications. The consumer
may also have control over networking components such as the firewall

Institute of Medicine (IOM):

An independent, nonprofit organization that works outside of government to provide
unbiased and authoritative advice to decision makers and the public

Institutional Review Board (IRB):

An administrative body that provides review, oversight, guidance, and approval for
research projects carried out by employees serving as researchers, regardless of the
location of the research (such as a university or private research agency); responsible for
protecting the rights and welfare of the human subjects involved in the research. IRB
oversight is mandatory for federally funded research projects

Integrated:

Designed to bring together multiple information systems and allow them to communicate
in a timely and effective manner and work together as one system

Integrity:

Under the HIPAA Security Rule, this means that electronic protected health information
is not altered or destroyed in an unauthorized manner

Interfaces:

Hardware or software that enable disparate CIS and HIS software systems to
communicate with each other

Internal validity:

An attribute of a study's design that contributes to the accuracy of its findings
International Classification of Functioning and Disability (ICF):

Classification of health and health-related domains that describe the body functions and
structures, activities, and participation

International Organization for Standardization (ISO):

A worldwide, nongovernmental, internationally recognized standards development body
Internet of Things (IoT):

A computing concept where every day physical objects are connected to the Internet and
able to identify themselves to other devices

Interoperability:

Standards that allow different health information systems to work together within and
across organizational boundaries in order to advance the effective delivery of healthcare
for individuals and communities

Interval data:

A category of continuous data that do not have a true zero and can have negative
numbers. An example of interval data is temperature, which can be negative or positive

Join:
Combine data from two or more tables in a database

Justice:

Treating all people fairly

<!-- PDF page 458 -->

BOWS Sasa eaeas aaeee
The management of information in the facility data repositories, policies and procedures.
and other work documents

Laboratory information system (LIS):

A system that provides a hub to integrate laboratory information, including orders with
results: there may be user access to the information. Other functionality includes
scheduling. billing, and other information needed by the lab: rarely is all of this
information integrated with an EHR

Legacy data:

Existing data, some of which are on paper, and some of which may already be digital.
Whatever the current format, they must be converted to a format that is compatible with
the new product or system

Legal health records:

A concept created to describe the data, documents, reports, and information that comprise
the formal business record(s) of any healthcare organization that are to be utilized during
legal proceedings

Legal hold:

A legal concept that requires special, tracked handling of patient records to ensure no
changes can be made to a record involved in litigation. Common in the paper record
environment to substantiate the integrity of the record, this is less common in the
electronic environment where audit logs are the standard

Limited data set:

Protected health information from which certain specified direct identifiers of individuals
and their relatives, household members, and employers have been removed

Linearization:

A subset of the ICD-11 foundation component, that is fit for a particular purpose
(reporting mortality. morbidity, or other uses); jointly exhaustive of the ICD universe
(foundation component); composed of entities that are mutually exclusive of each other;
and each entity is given a single parent

Litigation response:

Typically the term used to describe the processes and procedures invoked if the potential
for lawsuits or litigation is detected. It is a set of procedures that, when instituted, protects
the relevant records. Litigation response is not only triggered by atypical record
disclosure requests but by any sign or action that shows a potential for a lawsuit

Local area network (LAN):

A network that connects various devices together via communications within a small
geographic area such as a single organization

Logical Observation Identifiers Names and Codes (LOINC):

A dictionary of laboratory codes and clinical test descriptors, originated by Regenstrief
Institute and funded by federal support grants as a public resource for the common good.
It is publicly usable without any fees or license

Meaningful use:

The use of a certified EHR in a meaningful manner such as for e-prescribing: clinical
decision support; maintenance of a problem list of current and active diagnoses: the
exchange of health information; and the submission of quality or other measures. This is
evaluated as part of the EHR Incentive Program of CMS

Meaningful use of information:

<!-- PDF page 459 -->

Using systems with certified soltware to enhance the use of Gata obtained trom neaith
records

Measured service:

Use of resources in the cloud can be monitored. controlled. and reported, allowing for
better management

Medical identity theft:

The assumption of a person’s name and sometimes other parts of his or her identity—
such as insurance information or Social Security number—without the victim's
knowledge or consent to obtain medical services or goods, or when someone uses the
person's identity to obtain money by falsifying claims for medical services and falsifying
medical records to support those claims

Medical informatics:

Both the information and data parts as well as the controlling and automatic nature of
data processing itself

Medical scribe:

A medical student, nurse practitioner, or physician’s assistant who assists the physician
with the required documentation in the patient’s medical record

Metadata:

Data that provide information about another piece of data. Essentially, data about data
Method:

A piece of information stored about an object in an object-oriented database. It describes
how to use the stored data

mHealth:

A form of telehealth where wireless devices and phone technologies are used for the
generation, aggregation, and dissemination of health information between patients and
providers

Middleware:

A bridge between two applications or the software equivalent of an interface

Minimum necessary:

Requires covered entities to evaluate their practices and enhance safeguards as needed to
limit unnecessary or inappropriate access to and disclosure of protected health
information

Mixed methods research:

Studies that utilize data collection and data analysis methods from both quantitative and
qualitative research in one study

Mobility:

A benefit of cloud computing. Data streaming from the clouds allows for greater mobility
because the Internet is accessible from multiple mobile devices, such as smart phones and
tablets, PDAs, virtual desktops, or traditional laptops or PCs

Moral values:

A system of principles by which one guides one’s life, usually with regard to right or
wrong

Morbidity:

Diseases or conditions for which patients seek treatment

Mortality:

<!-- PDF page 460 -->

ihe cause of death on death certificates. iviortality Gata are used to present the
characteristics of those dying, determine life expectancy, and compare mortality trends
with other countries

Narrative-text string:

A type of search similar to the find functionality used every day in programs such as
Microsoft Word or Adobe Reader

National Council for Prescription Drug Program (NCPDP):

A not-for-profit ANSI-accredited standards development organization founded in 1977
that develops standards for exchanging prescription and payment information (NCPDP
2017)

National Drug File—-Reference Terminology (NDF-RT):

A data set created by the Veterans Administration for specific drug classifications
National Institute of Standards and Technology (NIST):

An agency of the US Department of Commerce, founded in 1901 as the nation’s first
federal physical science research laboratory

Natural experiments:

Where researchers have no control over the phenomenon under study. They do have the
study planned but are waiting for the event to occur naturally

Natural language processing (NLP):

A technology that converts human language (structured or unstructured) into data that can
be translated then manipulated by computer systems

Negation:

An issue with the widespread use of NLP in the real-time clinical domain. Negation
involves the ability of the processor to detect the differences between “no chest pain,”
meaning it is absent, and “chest pain.” meaning it is present

No-consent:

A model for HIE that does not require any agreement on the part of the patient to
participate in an HIE. HIEs that have adopted this model operate in states that explicitly
allow this model via legislation

Nominal data:

Those data where the categories are simply names. For example, a data element often
collected for healthcare consumers is gender

Nonexperimental research:

Where there is no random selection of participants nor is there any random assignment of
participants to study groups

Nonmaleficence:

A legal principle that means “first do no harm™

Notice of Privacy Practices (NPP):

An essential document regarding an individual's right to receive adequate notice of how a
covered entity may use and disclose his or her PHI. The notice also must describe the
individual's rights and the covered entity's legal duties with respect to that information
Null hypothesis:

A hypothesis that states there is no association between the independent and dependent
variables in a research study

Numerical (computational) literacy:

<!-- PDF page 461 -->

ihe ability to caiculate or reason numerically. An example of the need for tis can be
found in an understanding of body mass index calculations or if drug dosing may call for
calculations

Nursing informatics:

Where the practice of nursing intersects with computers and information science. At the
basic level it is using technology to improve patient care. The more advanced level is
with the nurse scholar conducting research to validate practice and identify means of
improving nursing practice to achieve enhanced outcomes and greater patient satisfaction
Object-oriented databases:

Designed to handle data types beyond text and numbers. An object-oriented database
stores two types of information about the object, the data itself and the method
Object-Role Modeling (ORM):

A language associated with information modeling, sometimes called fact-oriented
modeling. It uses graphical and textual languages to model and query information, as well
as a procedural language for designing conceptual models

Office for Civil Rights (OCR):

The enforcement agency for the HIPAA Privacy and Security Rule. Since April 14, 2003,
the Privacy Rule has been enforced by the OCR. The OCR has enforced the Security Rule
since July 26, 2009

Office of the National Coordinator for Health Information Technology (ONC):

Principal adviser to the secretary of the Department of Health and Human Services on the
development, application, and use of health information technology

ONC-Authorized Testing and Certification Bodies (ATCBs):

Empowered to perform complete EHR or EHR module testing and certification. They
utilize conformance testing requirements, test cases, and test tools developed by the NIST
to determine whether the software complies with the EHR Incentive Program
requirements for establishing meaningful use of an EHR

On-demand self-service:

Anyone with the appropriate permissions can make use of the resources without
additional intervention

Online diagnosers:

Individuals who use the Internet to determine a diagnosis or identify a medical condition
Ontology:

A system of categories used as a method for combining data; a common vocabulary
organized by meaning that allows for an understanding of the structure of descriptive
information that facilitates a specific topic or domain

Open System Interconnection Model (OSI):

Seven-layer model presenting the protocol layers that a typical data packet traverses
beginning with the electronic signal that starts the source data transmission, and ending
with the application layer in the destination application on a PC or server that receives the
transmitted data packet and translates it into meaningful data for display (ISO 2016)
Openness:

Flexibility to extend and improve the existing system with minimal impact

Operations:

In the context of HIPAA, any of the following activities: (1) quality assessment and
improvement activities, including outcomes evaluation, patient safety activities,

<!-- PDF page 462 -->

population-based activities. protocol development. ana case management and care
coordination; (2) competency assurance activities. including provider or health plan
performance evaluation, credentialing, and accreditation; (3) conducting or arranging for
medical reviews, audits, or legal services, including fraud and abuse detection and
compliance programs; (4) specified insurance functions, such as underwriting,
enrollment, premium rating. related to the creation, renewal, or replacement of health
insurance or benefits, along with risk rating and reinsuring risk relating to healthcare
claims; (5) business planning, development, management, and administration; and (6)
business management and general administrative activities of the entity, including but not
limited to deidentifying protected health information, creating a limited data set, and
certain fundraising for the benefit of the covered entity

Opt-in:

A model for HIE that requires patients to specifically affirm their desire to have their data
made available for exchange within an HIE. This option provides up-front control for
patients since because data cannot be included unless they have agreed

Opt-in with restrictions:

A model for HIE that allows patients to make all or some defined amount of their data
available for electronic exchange. Patients may restrict how their data is used by allowing
access only to specific providers, by allowing only specific data elements to be included,
or by allowing data to be accessed only for specific purposes

Opt-out:

A model for HIE that allows for a predetermined set of data to be automatically included
in an HIE. but a patient may still deny access to information in the exchange. This model
allows the consumer to prevent their data and information from inclusion in the HIE
Opt-out with exceptions:

A model for HIE that makes the patient’s information available in the exchange. but
enables the patient to selectively exclude data from an HIE, limit information to specific
providers, or limit exchange of information to exchange for specific purposes

Ordinal data:

Data where the names or labels have an order to them with meaning attached. For
example. a patient may be diagnosed with cancer, which is often represented as Stage I,
Stage II, Stage III, or Stage IV

Patient-centered medical home:

Also referred to as medical home, this is a program to provide comprehensive primary
care that partners physicians with the patient and their family to allow better access to
healthcare and improved outcomes

Patient portal:

A secure method of communication between the healthcare provider and the patient
Payment:

Encompasses activities of a health plan to obtain premiums or to determine or fulfill its
responsibility for coverage and provision of benefits under the health plan, and furnish or
obtain reimbursement for healthcare delivered to an individual and activities of a

healthcare provider to obtain payment or be reimbursed for the provision of healthcare to
an individual

Personal health record (PHR):

An example of consumer informatics. It is an electronic or paper health record maintained
and updated by an individual for himself or herself, a tool that individuals can use to

<!-- PDF page 463 -->

collect, tack. anc share past ano current information about their health or the health of
someone in their care

Physical models:
Capture the hardware composition of a system in terms of the computer and other

devices. The model is a pictorial representation of the arrangement of the different pieces
and connection points

Physical safeguards:
Physical measures, policies, and procedures to protect a covered entity's electronic
information systems and related buildings and equipment, from natural and
environmental hazards, and unauthorized intrusion

Physician champion:

A physician tasked with the responsibility of representing the views of the physician users
Physician Consortium for Performance Improvement (PCPI):

Develops, evaluates, uses, and disseminates best practices based on evidence-based
measures

Picture archiving and communication systems (PACS):

Provides storage of electronic images and reports

Placebo:

Does not contain the study medication/intervention

Platform as a service (PaaS):

At this intermediate level of capability consumers create or acquire applications using
programming languages and tools supported by the cloud computing service provider.
Although the consumer does not control the underlying infrastructure they do exercise
more control over the applications

Point-of-care testing (POCT):

Where the diagnostic tests are performed at or near where the patient care is taking place
Population (as related to research):

The universe of phenomena, objects, people, or data under investigation from which a
sample is taken

Population health:

The capture and reporting of healthcare data that are used for public health purposes. It
allows the healthcare providers to report infection diseases, immunizations, cancer, and
other reportable conditions to public health officials

Post hoc text processing:

Using algorithms after the data is entered to structure the data for processing

Practicality:

An aspect of an EHR that should be evaluated. It addresses costs including goals about
price, internal resources to maintain the EHR. whether the EHR is integrated or interfaced
with the practice management systems. and interfaces with labs

Practice management system (PMS):

Supports scheduling. financial, and billing activities. PMSs generally include patient
registration, scheduling, eligibility verification, charge capture, electronic claims
processing, billing, and collections

Precision medicine:

Tailoring medical treatments to the individual characteristics of each patient through the
ability to identify and classify subpopulations that differ in their susceptibility to a

<!-- PDF page 464 -->

Specific disease. and in the biology ana prognosis Of conditions they may acquire, and
their response to specific treatments

Predictive analysis:

Predicts future outcomes and is often used for simulating future scenarios that help
managers optimize their outcomes

Predictive modeling:

Where multiple data points are analyzed utilizing sophisticated software programs to
identify the one characteristic that results in a problem or provides the solution

Pre-empt:

In law, the principle that a statute at one level supersedes or is applied over the same or
similar statute at a lower level

Primary data use:

Use of healthcare data for direct patient care

Primary key:

Uniquely identifies the row in a database

Privacy:

The quality or state of being hidden from, or undisturbed by, the observation or activities
of other persons, or freedom from unauthorized intrusion; in healthcare-related contexts,
the right of a patient to control disclosure of protected health information

Private cloud:

Accessible to only one customer and can be operated by the organization, a third party, or
a combination of the two. at the customer’s location or off-site. Healthcare organizations,

especially larger ones, may choose this option due to the need for patient information
security or if sensitive research is being conducted

Probability:

Using patient-related data to determine the likelihood of various occurrences in the
disease process and modes of treatment

Protected health information (PHI):

Individually identifiable health information that is transmitted by electronic media,
maintained in electronic media, or transmitted or maintained in any other form or medium
Public cloud:

This cloud is open to the general public and owned by an academic institution, the

government, or some other organization for the benefit of the public. The owner or a third
party or some combination thereof can operate it, at any location

Public health:

The level and distribution of disease, functional status, and well-being of all of the
inhabitants of a given neighborhood, city, region, state. country, or the world

Public health informatics:

The systematic application of information and utilization of computer technology to
support public health initiatives as related to research, education, and delivery of public
health services

Qualitative research:

A philosophy of research that assumes that multiple contextual truths exist and bias is
always present

Quality improvement (QI):

<!-- PDF page 465 -->

44 Set Of activities that measures the quality Of a service or product through systems or
process evaluation and then implements revised processes that result in better healthcare
outcomes for patients, based on standards of care

Quantitative research:

A philosophy of research that assumes that there is a single truth across time and place
and that researchers are able to adopt a neutral, unbiased stance and establish causation
Quasi-experimental:

A research design that resembles experimental research but lacks random assignment to a
group and manipulation of treatment

Random access memory (RAM):

Temporary memory used when a software application is in use or when the computer
starts up

Random sample:

An unbiased selection of subjects that includes methods such as simple random sampling.
stratified random sampling. systematic sampling, and cluster sampling

Rapid elasticity:

Service is provided on demand, meaning that more can quickly be provided when needed
and reduced just as fast, so the consumer only pays for what they need and use

Ratio data:

In addition to the equal intervals between data points seen in continuous data, ratio data
have a true zero (0) point. An example of ratio data in healthcare would be “patient

weight™

Read only memory (ROM):

Permanent memory that can be read from but not changed by any applications’ or users’
actions

Record:

In database terminology, a collection of fields that are related in a database

Record custodians:

Also known as record stewards, they are commonly charged with leading
multidisciplinary definition projects for both the HIPAA-required Designated Record Set
and the legal health record. They are also expected to develop proper organization,
management, guidelines, and processes related to the use of business records as a
protective legal defense tool

Recovery point objective (RPO):

The length of time that you can operate without a particular application

Recovery time objective (RTO):

The maximum amount of time tolerable for data loss and capture

Red flags:

Suspicious documents, information, or behaviors that indicate the possibility of identity
theft. Examples of red flags include inconsistencies in documents (driver's license and
insurance card), documents that appear to be altered, and not having more than one form
of ID (insurance card but no other form of ID)

Regional Extension Centers (RECs):

Established by the ONC to assist primary care providers in quickly becoming adept and
meaningful users of EHRs. RECs provide training and support services to assist doctors

<!-- PDF page 466 -->

ia other providers in adopting Cris. share information and guidance to heip with Orin
implementation, and give technical assistance as needed
Relational database:
In such a database, data with a common purpose. concept, or source are arranged into
tables. The relationship between the tables is displayed in an entity relationship diagram
(ERD)
Reliability:
A measure of consistency of data items based on their reproducibility and an estimation
of their error of measurement
Rendition:
The act of rendering data into documents, usually in report form. Report writers are the
most common form of rendering, but there are others such as the creation of documents
for continuity of care based on preprogrammed routines as required by meaningful use
Reputation:
The reputation of the vendor should also be evaluated when purchasing an EHR,
including how established the vendor is, references from other clients, and confirmation
that their software is certified
Request for information (RFI):
The RFI is used to ask vendors for information about their products and services. It is
often used to obtain information from a large number of vendors to narrow the field of
vendors to whom a request for proposals will be issued
Request for proposal (RFP):
The RFP is a formal request to vendors to provide specific information about how they
can meet the organization's specific requirements. In the RFP. the organization should
describe the goals and priorities for the IT acquisition including technical and functional
requirements
Required implementation specifications:
Standards under the HIPAA Security Rule that are not optional, but must be implemented
in conformance with the regulation
Research:
(1) An inquiry process aimed at discovering new information about a subject or revising
old information. Investigation or experimentation aimed at the discovery and
interpretation of facts, revision of accepted theories or laws in the light of new facts, or
practical application of such new or revised theories or laws; the collecting of information
about a particular subject: (2) As amended by HITECH, a systemic investigation,
including research development, testing, and evaluation, designed to develop or
contribute to generalized knowledge (45 CFR 164.501 2013)
Research question:
Research questions restate the research problem, name the independent and dependent
variables, participants, and research site. but with a narrowed focus
Resource pooling:
The cloud computing provider resources serve multiple consumers, usually independent
of location, though these can be specified by the consumer
Resource sharing:

Being able to use the hardware, software, or data anywhere in the system

Retrospective research:

<!-- PDF page 467 -->

A type of research concucted by reviewing records trom the past (for exampie. birth and
death certificates or health records) or by obtaining information about past events through
surveys or interviews

Reverse map:

Goes from a newer source code or data set to an older target code or data set

Risk:

The probability of incurring injury or loss, the probable amount of loss foreseen by an

insurer in issuing a contract, or a formal insurance term denoting liability to compensate
individuals for injuries sustained in a healthcare facility

RxNORM:

A system created by the National Library of Medicine, for describing clinical drugs.
RxNorm is the meaningful use specification for pharmaceutical names and codes in the
United States

Sample:

A set of units selected for study that represents a population

Sanctions policy:

Under the HIPAA Security Rules, this must outline how cases of noncompliance will be
addressed within the organization knowing that even with a strong risk management plan.
the potential for noncompliance (either intentional or nonintentional) still exists

Scalabili

The ability to support growth while maintaining the same level of service
Scatterplot:

A visual representation of data points on an interval or ratio level used to depict
relationships between two variables

Seamless care:

Consistent, coherent, logical, without discontinuities or disparities, and of uniform quality
care

Secondary data use:

The nondirect care use of personal health information and other healthcare data
Secondary release of information:

When the authorized recipient will be distributing the information to other individuals or
agencies

Security:

A benefit of cloud computing. The security of the cloud application is paramount for
healthcare providers to be able to ensure the privacy of individually identifiable

healthcare data. Cloud computing service companies working with providers and others
would be subject to all aspects of the HIPAA Privacy and Security Rules

Security incident:

The attempted or successful unauthorized access, use, disclosure. modification, or
destruction of information or interference with system operations in an information
system

Security Risk Analysis:

Provides covered entities and business associates with the structural framework upon
which to build their HIPAA Security Plan. Covered entities and business associates are
required to conduct a Security Risk Analysis to evaluate risks and vulnerabilities in their
environment and to implement reasonable and appropriate measures to protect against

<!-- PDF page 468 -->

reasonably anticipated threats or hazards to the security of integrity of electronic
protected health information

Select query:

The purpose of a select query in SQL is to pull records that meet a certain criteria from a
particular table or combination of tables

Semantic interoperability:

The ability to exchange data and information with its original meaning intact and
understood by all receivers

Social media:

Websites and applications that enable users to create and share content or to participate in
social networking

Software as a service (SaaS):

The highest level of cloud computing service models, SaaS enables access to the cloud
computing provider's applications via a variety of devices, usually through an interface
such as a web browser

Source:

The code or data set from which the data map originates

Spoliation:

The malicious alteration, concealment, or destruction of evidence

Standards development organizations (SDOs):

An organization involved, in the healthcare context, in creating and maintaining
healthcare standards. In order to promulgate a recognized standard, SDOs must be
accredited by ANSI and. if applicable, the ISO

State Rules of Civil Procedure:

State laws adopted by the state from the US Federal Rules of Civil Procedure that provide
guidance regarding civil procedure within each state (US Courts 2016)

State Rules of Evidence:

State laws adapted by the state from the US Federal Rules of Civil Procedure that provide
guidance regarding rules of evidence and civil procedure within each state (US Courts
2016)

Structured data:

Binary, machine-readable data in discrete fields, with limitations on what can be entered
into the field. The structured entry of healthcare data involves the use of templates and
on-screen forms with the possible entry fields and the potential entries in those fields
controlled, defined, and limited. Structured data can have many benefits including
completeness, quality, and accessibility of the data for a variety of purposes

Structured Query Language (SQL):

A fourth-generation computer language that includes both DDL and DML components
and is used to create and manipulate relational databases

Systematized Nomenclature of Medicine Clinical Terms (SNOMED CT):

A processable collection of medical terminology covering most areas of clinical
information such as lab results, nonlab interventions and procedures, anatomy, diagnosis
and problems, and nursing. It is a logically organized and massive terminology, mostly
ordered by a formal description logic, which permits SNOMED CT to benefit from the
classifying reasons developed by computer science and the fields of formal ontology and
logic

<!-- PDF page 469 -->

sargete
The code or data set in which one is attempting to find a code or data representation with
an equivalent meaning

Technical safeguards:

The technology and the policy and procedures for its use that protect electronic protected
health information and control access to it

Technology literacy:

Entails having some basic knowledge about technology, some basic technical capabilities,
and the ability to think critically about technological issues and act accordingly

Telehealth:

A telecommunications system that links healthcare organizations and patients from
diverse geographic locations and transmits text and images for (medical) consultation and
treatment

Telemedicine:

The remote delivery of healthcare services over a telecommunications network

Temporal:

An issue with the widespread use of NLP in the real-time clinical domain. Temporal
means the computer can detect any time frames included when the concept 1s identified.
For example, “past history of cancer” is very different from simply “cancer™

Terminal emulation software:

Used on a personal computer to allow a user to connect to a host as if the user is ona
dumb terminal

Terminal-to-host:

The application and any data stay on a host computer with the user connecting either via a
dumb terminal or using terminal emulation software on a personal computer to connect as
if the user is on a dumb terminal. Sometimes this arrangement is also termed a thin client,
with most of the actual processing taking place on a central computer

Terminology:

A set of terms representing the system of concepts of a particular subject field

Threat:

The potential for exploitation of a vulnerability or potential danger to a computer,
network, or data

Three-tiered architecture:

Expands on the two-tier system with the addition of an application server that contains
the software applications and the business rules. Clients in this architecture are called
“thin clients” because most of the processing is done on the server, and the client has very
little software installed on it

Topology:

The network's physical layout. Types of cabled network topologies include point-to-
point, star, bus, tree, or ring

Transaction:

The transmission of information between two parties to carry out financial or
administrative activities related to healthcare

Transaction set:

The data required to complete a specified communication

Transaction standards:

<!-- PDF page 470 -->

&stabdlish the means Dy which a sender transmits or communicates Gata or information to
a receiver (also known as data-interchange standards)

Translational medicine:

Taking the scientific knowledge gained from basic advances in research to the bedside by
developing new procedures and modes of treatment to improve healthcare

Transparency:

The end user sees the distributed system as a single machine

Treatment:

The provision, coordination, or management of healthcare and related services for an
individual by one or more healthcare providers. including consultation between providers
regarding a patient and referral of a patient by one provider to another

T-test:

Used to compare current data to a company benchmark

Two-tiered model:

A model composed of several client computers that are used to capture and process the
data. The servers in this configuration are powerful machines that have application
software installed on them and in turn store the data captured by client machines

Unified Modeling Language (UML):

A common data-modeling notation used in conjunction with object-oriented database
design

Uniform Rules for e-Discovery:

Amendments to the FRCP specifically designed for electronically stored information
Unintended consequences:

Unanticipated and undesirable issues or problems

Unstructured data:

Unstructured data entry is the use of free text or string data in the health record. This does
not mean that there is no organization to the data, just that it is not structured with
specific data elements, allowable values, and so on. In the paper record a large amount of
the data, especially the day-to-day progress notes, were unstructured

Usability:

An aspect of an EHR that should be evaluated. It addresses the speed and ease of use,
including goals about tasks that must be done fast, computer literacy of the practice staff.
and the methods by which data will be entered

Use case:

A technique that develops scenarios based on how users will use information to assist in
developing information systems that support the information requirements

Valid authorization:

Under HIPAA. a valid authorization under section 164.508 must contain at least the
following elements: (i) A description of the information to be used or disclosed that
identifies the information in a specific and meaningful fashion: (ii) The name or other
specific identification of the person(s), or class of persons, authorized to make the
requested use or disclosure: (iii) The name or other specific identification of the
person(s), or the class of persons, to whom the covered entity may make the requested
use or disclosure; (iv) A description of each purpose of the requested use or disclosure:

(v) An expiration date or an expiration event that relates to the individual or the purpose
of the use or disclose: (v1) Signature of the individual and the date. If the authorization is

<!-- PDF page 471 -->

signed by a personal representative of the individual. a description of sucn
representative's authority to act for the individual must also be provided (45 CFR 164.508
2013)

Validity:

(1) The extent to which data correspond to the actual state of affairs or that an instrument
measures what it purports to measure; (2) A term referring to a test's ability to accurately
and consistently measure what it purports to measure

Values:

What ethics and morals are based on; the beliefs or standards, on which we base our
judgment

Variable:

A characteristic or property that may take on different values

Virtual private networks (VPNs):

Extend the firewall protection boundary beyond the local intranet by the use of
cryptographically protected secure channels at the IP level. A VPN is a private network
that uses a public network (usually the Internet) to connect remote sites or users together
privately

Visual literacy:

The ability to understand graphs or other visual information. For example, the consumer
may need to understand a graph trend line of laboratory results

Vital statistics:

Statistics on events such as birth and death: important enough that a government collects
information on them through certain registration procedures

Vocabulary:

A dictionary of terms; that is, words and phrases with their meanings

Vulnerability:

An inherent weakness or absence of a safeguard that could be exploited by a threat
Vulnerable subjects:

In the context of research studies are children, pregnant women, human fetuses, neonates,
mentally disabled individuals, educationally or economically disadvantaged, prisoners or

persons with incurable or fatal diseases. The study participants in these categories require
additional consideration and/or protection

Warm site:

A type of data backup facility. IT provides basic infrastructure, but takes time. possibly a
week, to activate. This is less expensive than a hot site

Whistle-blower:

One who reports a wrongdoing

Wide area network (WAN):

A computer network that connects devices across a large geographic area

Workforce:

Employees, volunteers, trainees, and other persons whose conduct, in the performance of
work for a covered entity or business associate, is under the direct control of such covered

entity or business associate, whether or not they are paid by the covered entity or business
associate

World Wide Web (WWW):
A global network of networks offering services to users with web browsers

<!-- PDF page 472 -->

Gartner. 2016. IT Glossary. http://blogs. gartner.com /it-glossary/big-data/.

Institute of Medicine of the National Academies. 2016. Advising the nation/Improving
health. https://www_nationalacademies.org/hmd/~/media/Files/A bout%20the%201O
MIOM-brochure-website.pdf.

International Standards Organization. 2016. ISO 9000- Quality Management. http://ww
w.iso.org/iso/home/standards/management-standards/iso_9000.htm.

National Council for Prescription Drug Programs (NCPDP). 2017. About Us. http://ww
w-ncpdp.org/About-Us.

National Institute of Standards and Technology (NIST). 2011. Accredited Standards
Committee (ASC) X12. Response to the National Institute of Standards and
Technology, Federal Agency Participation. https://www.nist. gov/sites/default/files/doc
uments/standardsgov/ASC-X12-Consolidated-NIST-NFI-Response-2-16-11 pdf.

ONC. 2012. Component 5: History or Health Information Technology in the US.
(Spring):19. https://www.healthit. gov/sites/default/files/Comp-05-Instructor-Manual.p
df

US Courts. 2016. Current Rules of Practice and Procedure. http://www.uscourts.gov/rule
s-policies/current-rules-practice-procedure.

<!-- PDF page 473 -->

A

Access controls, 309-10, 313-14, 473
Accessibility of data, 205, 348, 350, 439. 455
Accessibility of services, 460
Access to information
in cloud computing, 458
Cures Act on, 275-78
denial of, 270-71
disparities in, 149-50, 417
by healthcare providers, 69
in long-term care settings, 32
management standard for, 305
by patients, 23, 66, 146, 270-71
right to authorize access, 271
by unauthorized users, 301, 315
Accountability
in access control standard, 313
in device and media controls standard, 311
digital health technology and, 422
in information governance, 356
of project managers, 88
quality of care and, 20, 70
Accountable care organizations (ACOs), 70, 71, 114. 458, 460-62
Accounting of disclosures, 272-73, 325
Accreditation, 17, 88. 100, 145, 331, 476
Accuracy
of data, 24, 26, 97, 145, 175, 202-3. 348. 350
of diagnosis, 452
of machine learning models, 247-48
ACHIPs. See AMIA Certified Health Informatics Professionals
ACOs. See Accountable care organizations
Actors, information blocking prohibitions applied to, 276-77
Acute hepatic porphyria (AHP). 244
Adaptable solutions, 107-8
Addressable implementation specifications, 299, 300, 303-7, 310-15
Address Discrepancy Rule, 322
Administrative decision support systems, 142, 145-48
Administrative functions of EHRs, 24, 26

<!-- PDF page 474 -->

Acmiunistrative safeguards. 2OU. 266. 277, 5UL—S
Administrative simplification, 256, 257, 266
Adoption
of CDSSs, 156-57
of classification systems. 45
of coding systems, 46, 49, 50, 52, 75
of data analytics, 251
of digital health technology, 402-3, 408. 409, 422-23
of EHRs, 3, 20-21, 28-31, 55, 166, 193, 467. 480
of health information exchanges, 57, 62-65, 67
of machine learning, 251
Rogers Adoption Curve, 92
of technology-based solutions, 90, 92-93
of tethered PHRs. 108
Advanced Encryption Standard (AES), 314, 315
Advanced Health Informatics Certification (AHIC), 476, 480
Advisory board directors, 91
Agency for Healthcare Research and Quality (AHRQ). 150, 152, 154
Agency for Toxic Substances and Disease Registry, 441-42
Aggregated HIEs, 58
Aggregation of data. See Data aggregation
AHIMA. See American Health Information Management Association
AHP. See Acute hepatic porphyria
AL. See Artificial intelligence
AIDS. See HIV/AIDS
All of Us Research Program, 225-26
AlphaF old2, 470-71
Alternate hypotheses, 174, 223
AMA. See American Medical Association
Amazon, 115
Ambulatory care settings, 27, 31-32, 70-71, 102, 185
Amendment requests, 271-72
American Health Information Management Association (AHIMA)
Body of Knowledge. 511
Career Map, 481
Certified Health Data Analyst credential, 170
Code of Ethics, 366-67, 372, 376
Consumer Health Information Bill of Rights, 274, 275
credentialing examinations offered by, 476
on data quality, 346-49
digital health as defined by. 398
Information Governance Adoption Model, 356
Information Governance Principles for Healthcare, 355-56
on legal health records, 156
MyPHR.com website, 417
RFI/RFP template. 517-37
Standards of Ethical Coding, 368
on technology-based solution adoption, 90, 92
on telemedicine, 407

<!-- PDF page 475 -->

American -viedical Association (ALA). 9U, 4U1l—2
American Medical Informatics Association (AMIA), 368-72, 476, 480
American Recovery and Reinvestment Act of 2009 (ARRA), 6-7, 55, 256, 257. 308, 365
American Society of Health Informatics Managers, 480
American Telemedicine Association (ATA), 402
AMIA Certified Health Informatics Professionals (ACHIPs), 480
Analysis of data. See Data analysis
Analysis of variance (ANOVA) testing, 183-84
Analysis phase of SDLC, 96
Analytics. See Data analytics
Analytics and reporting verification process, 98-99
Ancillary systems, 18, 23, 28, 29
ANNs. See Artificial neural networks
Anonymized data. See Deidentified health information
Antivirus software, 365, 381, 472, 473
Apple HealthKit, 416
Application of data, in data quality management model, 346
Application programming interfaces (APIs). 56, 277-78, 407
Applied research, 167
AR. See Augmented reality
Archival systems, 457
Area under the curve (AUC), 250
ARRA. See American Recovery and Reinvestment Act of 2009
Artificial intelligence (AI). See also Natural language processing
algorithms used in, 453, 471
AlphaF old2 and, 470-71
clinical decision-making and, 409
decision support systems and, 68
deep learning and, 180, 471
digital health technology and, 401-2
ethical concerns regarding, 471
Internet of Things and, 419
limitations of, 454
predictive modeling and, 462
Artificial neural networks (ANNs), 185
Assessment. See also Testing
of clinical outcomes, 171-72
of data quality, 347
ecological momentary, 412
hazard vulnerability, 329
in public health informatics, 432, 435
of risk, 289-90, 300, 302. 320, 325-26, 329, 387
Association of Schools and Programs of Public Health, 433
Assurance, as core function of public health, 432, 433
Asynchronous interactivity, 406-9, 411, 414
ATA. See American Telemedicine Association
Attrition of subjects, as threat to internal validity, 177
AUC. See Area under the curve
Audit control standard, 314

<!-- PDF page 476 -->

Audit logs. 3U5. 3/4
Audits, 291-92, 304, 314, 318, 320
Audit trails, 154, 285, 381, 402, 422
Augmented reality (AR), 455-56
Authentication methods, 314, 473
Authorizations for disclosure of PHI, 167, 267-69
Automatic logout, 311, 313
Autonomy

CDSSs and, 154, 156

defined, 364

patient information and, 362, 377, 379

PHRs and, 382

in provisioning of care, 376

technology use and, 372, 403
Availability

of data, 5, 8. 44. 114, 306, 316, 327, 458

of information, 28, 32, 33

in information governance, 356

of open-source data science tools, 12

B

BAAs. See Business associate agreements
Background checks, 324, 372
Backups, 306-7, 311-12, 316, 327, 373. 457
Bar charts, 187, 216, 217, 220
BAs. See Business associates
Basic research, 167
BCP. See Business continuity planning
Behavioral healthcare, 32-33, 65, 151
Beneficence, 364, 372, 376-77, 383-84, 403, 471
BIAs. See Business impact analyses
Biases

in data, 216, 235, 237, 453, 471

of healthcare providers, 149

implicit, 6

of patients, 154

selection, 177
Big data

analysis of, 7, 68, 182, 224-26

challenges related to, 6

characteristics of, 204—5, 354

data governance of, 354

descriptive research with, 170

growth of, 11, 44, 115, 204

management of, 7

precision medicine and, 464
Bill payment services, 31, 90, 109
Biomedical informatics, 368, 432, 475-76
BI systems. See Business intelligence systems

<!-- PDF page 477 -->

Divariate correlation tests, Lol, 1s2
BLS. See Bureau of Labor Statistics
Blue Button portal, 146-48
Boards of directors, 89, 91, 95-96, 323, 326
Boxplots, 190, 222
Breaches
audits following, 291-92
as defined by HIPAA, 289, 298
notification of, 257, 290-91, 298, 319-20
tisk assessment of, 289-90
types of, 298-99, 304
“Break the glass” method, 313
Bureau of Labor Statistics (BLS), 474
Business associate agreements (BAAs). 260, 308, 327
Business associates (BAs)
background checks for, 324
breaches by, 289-92, 319
as defined by HIPAA, 259. 307-8
Privacy Rule on, 257-60, 262. 273, 289-92
Security Rule on, 299-302, 307-8, 320
Business continuity planning (BCP), 328
Business impact analyses (BIAs), 326-27, 329
Business intelligence (BI) systems, 134-35

Cc
CAC. See Computer-assisted coding
CAHIIM. See Commission on Accreditation for Health Informatics and Information
Management Education
Capital costs, 107
Cardinality, 118. 119
Care coordination
in ACOs, 460-62
aggregation of data for, 75, 458
digital health technology and, 401, 412
health information exchanges for, 62
in long-term care settings, 32. 151
medical homes and, 459-60
seamless care and, 468-69
Career Map (AHIMA), 481
Case control research, 170
Case studies
data governance vs. information govemance, 357
disease prediction, 244
EHR adoption, 30-31
EHRs for research, 193
genetic predictive testing, 380
HIPAA Privacy and Security Rule violation, 318-19
hospital data quality management, 353
human resource management system upgrades, 103-4

<!-- PDF page 478 -->

interoperability, /4—/)
litigation and metadata, 286-87
MIMIC-III data set, 227
NHANES data set, 227
normalized databases, 119-25, 503-7
patient engagement, 147-48
public health infrastructure, 438-39
quantitative research, 193
ransomware attacks, 332
real-world applications of public health informatics, 442
social networking site policies, 384-85
Stanford Medicine Research Data Repository, 136-37
telehealth, 332-33, 409-10
tethered PHR implementation, 108-9
Categorical data, 168. 174, 181, 187-88, 209-10, 213-14
Cause and effect, 170. 186
CDM. See Charge description master
CDRs. See Clinical data repositories
CDSMP. See Stanford Chronic Disease Self-Management Program
CDSSs. See Clinical decision support systems
CEHRT. See Certified Electronic Health Record Technology
Census, as data collection method, 175
Centers for Disease Control and Prevention (CDC)
applications developed by, 456
COVID Data Tracker, 442, 456
Division of Population Health, 463
EPI-Info from, 186
FluView initiative, 442
Health Literacy Action Plan, 386
ICD-10 development and, 47
National Notifiable Diseases Surveillance System, 72, 442, 539-41
on public health informatics, 432, 433
Public Health Information Network, 440
Vision for Public Health Surveillance in the 21st Century, 441-42
Centers for Medicare and Medicaid Services (CMS). See also Meaningful Use program:
Medicaid: Medicare
ACOs and, 71, 461
EHR regulations from, 17, 18
FHIR use explored by, 54
Health Information Exchange Objective. 58
ICD-10 development and, 47
Innovation Center, 469
Level II HCPCS codes maintained by. 50
measures reporting. 56
patient education by, 463
Quality Assurance and Practice Improvement surveys, 143
Quality Payment Program, 114
Security Rule enforcement by, 316-17
telehealth services expanded by, 333
