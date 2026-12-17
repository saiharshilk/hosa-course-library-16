# Chapter 7: Introduction to Research

Source: https://archive.org/details/introduction-to-health-informatics-third-edition-ahima/page/n233/mode/2up

PDF pages: 142–172 (31). Text recovered by OCR (tesseract) because the PDF's own text layer is scrambled; expect recognition errors.

<!-- PDF page 142 -->

Chapter

Introduction to Research
By Yanshan Wang, PhD, EAMIA

Learning Objectives

e Develop a personal vocabulary of research-related terms
« Apply the steps in the research process

e Articulate the role of the EHR in healthcare research

e Relate the principles of research design

« Examine statistical analysis tools

¢ Select the means of appropriate data analysis

© Choose the appropriate means for data visualization

<3

Alternate hypothesis
ANOVA

Applied research
Basic research

Cause and effect
Clinical outcomes assessment
Control group
Correlational research
Dashboard

Data analysis

Data mining

Data retrieval

Data visualization
Dependent variable

<!-- PDF page 143 -->

VEsSLIIPUVe Coca cil
Descriptive statistics
Double-blind study
Electronic health records
Experimental research
Export

External validity

Field studies
Forecasting

Historical research
Hypotheses

Import

Independent variable
Inferential statistics
Institutional review board (IRB)
Internal validity
Metadata

Mixed methods research
Natural experiments
Nonexperimental research
Null hypotheses
Placebo

Population

Predictive analysis
Python

Qualitative research
Quantitative research
Quasi-experimental
Random sampling
REDCap

Reliability

Research

Research question
Retrospective research
Sample

Scatterplots

Structured Query Language (SQL)
ttest

Validity

Variable

Vulnerable subjects

Research is

an inquiry process aimed at discovering new information about a subject or
revising old information. Investigation or experimentation aimed at the discovery
and interpretation of facts, revision of accepted theories or laws in the light of new
facts, or practical application of such new or revised theories or laws: the
collecting of information about a particular subject. (AHIMA 2017)

<!-- PDF page 144 -->

445 a result OF @ fieaitn information iechnoiogy for Cconomic and Wiinicai rieaith
(HITECH) Act modification, research is considered to be “a systemic investigation,
including research development, testing and evaluation, designed to develop or contribute
to generalized knowledge.” Electronic health records (EHRs) are electronic versions of
patients’ past records generated from their clinical visits (Wang et al. 2018). Since the
HITECH Act was signed into law in 2009. many healthcare institutions have adopted
EHR systems. The primary use of EHR data is to serve clinical care and facilitate billing.
As the quantity of EHR data has increased in recent decades, they have been used for
research purposes. which is considered to be a secondary use of the data.

Using patient information for research purposes is quite appealing due to the
capabilities of the EHR to capture or manipulate data in ways that were not previously
available or that were time consuming and difficult. For example, tracking just one
patient's blood pressure over several episodes of care. using paper charts, would require
abstracting the readings from each of the records for the individual encounters. By
contrast, with an EHR and health information exchange (HIE), the underlying databases
could be queried across episodes of care and even different healthcare organizations for a
specific period of time for that patient. Using the EHR. the possibilities for accessing this
same information for groups of patients such as different age groups. presence of other
specific diagnoses, medications and treatment provided, and so on, are almost limitless.

There are regulations specifically for using patient identifiable information for research
purposes. The Health Insurance Portability and Accountability Act of 1996 (HIPAA)
privacy rule requires prior patient authorization for internal use or for the disclosure of
patient information for research use unless one of several exceptions are met or if
approved by a privacy board or the organization’s institutional review board (IRB) (45
CFR 160.514(d)). Situations that do not require patient authorization include

e Reviewing the information to plan for research to include developing the research
question or hypothesis but maintaining the patient information within the covered
entities that are defined in the HIPAA as health plans, healthcare clearinghouses, and
healthcare providers:

¢ Studying those who are no longer living: and

« Using only a limited data set where data have been deidentified (removing any
information that could be used to identify the individual: AHIMA 2017). also
referred to as anonymized data.

The HIPAA privacy rule’s minimum necessary standard requires covered entities to use
the minimum personal health information necessary for the research project (45 CFR
164.502(b): 45 CFR 164.514(d)). The minimum necessary standard must be followed
even when the use of the patient information is authorized or a waiver has been granted.
HIPAA is the primary federal regulation that addresses the use of this information, but the
Federal Policy for Protection of Human Subjects. also called the Common Rule, must be
considered when support for the research has been provided by the federal government
and includes entities such as the Department of Health and Human Services (HHS) and
Veterans Affairs (45 CFR 46.111(a) (7)). The Common Rule is a set of regulations
regarding human research and testing governed by the IRB (AHIMA 2017). Researchers
must also be compliant with state laws that cover the access and use of patient data,
which are. in some instances, more stringent or cover particular types of data such as for
HIV or genetics.

Principles of Research Design

<!-- PDF page 145 -->

Vonsistent with the Gelimition of research tO fing mew information, research can be
divided into two major types: basic research and applied research. Basic research. which
can also be referred to as pure or theoretical, is done with a “focus on the development
and refinement of theories” (AHIMA 2017) but not necessarily to identify a solution to
the problem. Applied research, also referred to as practical or clinical research, “focuses
on the use of scientific theories to improve actual practice” (AHIMA 2017). Moreover, it
is common for the initial research on a new topic to involve exploratory studies designed
to evaluate current practices for the emerging topic (Dolezel and Moczygemba 2015).

For either basic or applied research, addressing the research design before a study
begins provides “structure of the study ensuring that the evidence collected will be
relevant and that the evidence will unambiguously and convincingly answer the research
question; the design includes a detailed plan that, in a quantitative study includes
controlling variance” (AHIMA 2017). One component of the overall research design is
the research approach. There are three types of research approaches used for conducting
research inquiries: quantitative. qualitative. and mixed methods. Researchers must
consider the purpose of the study when selecting the research approach (Layman and
Watzlaf 2017). To test a hypothesis where numerical data can be collected for statistical
analysis, a quantitative research approach is indicated. Conversely, qualitative studies to
gather information would be appropriate to explore the perceptions of individuals or
groups in a new area or regarding a shared experience.

Quantitative Research

Quantitative research aims to test a theory by defining specific, measurable study
variables, collecting and analyzing data on those variables. and conducting statistical tests
to examine the relationships among the variables (Creswell 2011). Quantitative research
is used extensively in healthcare studies. To begin, quantitative researchers first conduct
extensive literature reviews to establish the importance of the research topic, to
understand what previous research has been conducted. and to define the study variables
and methods based on the evidence-based work of previous researchers. Data collected
for the study are generally numerical (for example, age and lab test results) and
categorical (for example. gender, race, and comorbidity). Quantitative researchers seek to
collect large amounts of data from many participants on the explicitly defined study
variables. An example of a quantitative study would be a study on the impact of the
COVID-19 pandemic on surgical neuro-oncology multidisciplinary team decision-making
in which a survey was used to collect data from neurosurgical units (Price et al. 2020).
This study conducted quantitative analysis to investigate whether COVID-19 had caused
patients who required surgery for malignant brain tumors to receive different treatment.

Qualitative Research
Qualitative research involves investigating nonnumerical observations such as words
and perceptions (Forrestal 2016. 565). Often the qualitative study does not start with
defining a hypothesis to be proved or disproved in the study, or by defining specific
variables to be examined (Creswell 2011, 16). Instead, the research questions are broad
and open-ended, such as, “What motivated you to study health informatics?” Qualitative
studies aim to analyze the data for emerging themes that can be used to derive meaning
(Creswell 2011, 16). The nonnumerical data analyzed in these studies can be words,
gestures, actions, pictures, audio and video recordings, activities, or perceptions of the
study participants gathered from open-ended questions asking their opinions (Layman
and Watzlaf 2017).

Usually, data in qualitative research are collected on a small group of participants via
surveys, interviews, and focus groups (Creswell 2011, 16). A common way to analyze the

<!-- PDF page 146 -->

Gala 15 tO 100K for Ulemes in tie respondents answers to tle research questions. im one
qualitative study, the researchers collected data on the opinions on HIEs, e-prescribing (e-
Rx), and personal health records (PHR) of individuals who were invited to participate in
focus groups (Cochran et al. 2015). Qualitative analysis was conducted using transcribed
audio data. For example, NVivo qualitative statistical software was used to identify
common themes, which were compiled for each of the discussion categories: HIE. e-Rx.
and PHR. Results indicated respondents were concerned about privacy and security, cost
of implementation, and quality of care in these practices (Cochran et al. 2015, 1).

Mixed Methods Research

Mixed methods research studies use data collection and data analysis methods from
both quantitative and qualitative research in one study. The major part of the mixed
methods study can be either quantitative or qualitative. These studies are more
complicated to undertake than a quantitative or qualitative study, but the combination of
the two approaches provides a more in-depth picture of the phenomenon under study
(Creswell 2013, 534). A common form of mixed method studies begins with a largely
quantitative component followed by a smaller qualitative component such as a study to
record customer satisfaction with 25 closed questions asking the user to rate their
satisfaction on various factors followed by four or five written response questions for
further comments and suggestions.

For example. a mixed methods study on the benefits of telemedicine in rural
communities explored hospital staff perceptions on the benefits of telemedicine (Potter
et al. 2016). Data were collected with surveys, phone interviews, and site visits.
Descriptive and thematic data analysis was conducted. Survey respondents reported tele-
emergency was beneficial to rural communities, and interviewees indicated that
telemedicine improved the hospitals’ image in the community (Potter et al. 2016, 1).

Experimental Research

Random sampling is a sampling method used to select an unbiased group of study
participants (AHIMA 2017). Experimental research is conducted using random
sampling to assign participants to either a study or a control group (Forrestal 2016, 585).
During the study, one group is subjected to the study treatment, and the other group.
called the control group. is not given the study treatment. It should be noted that
administering treatment, or an intervention, can mean providing a new type of physical
therapy. having participants listen to educational videos on coding practices, or giving
them a medication. By contrast, the control group in these studies would use the existing
type of physical therapy, would not listen to the video on new coding practices, and
would be given a placebo that does not contain the new medication. Results from both
groups are then compared to determine the effectiveness of the treatment. A double-blind
study is one in which neither the participants nor the researchers know who is in the
control group and who is in the study group. This type of study can minimize the
influence from researchers, but it is not always feasible to conduct double-blind study,
especially if the interventions for study and control groups are different. Experimental
research can be used to give strong evidence of cause and effect. which means that
researchers can state with some confidence that the variable under study caused. or did
not cause, the effect under study (Layman and Watzlaf 2009, 115).

There are many nonexperimental research studies conducted where there is no
random selection of participants, nor is there any random assignment of participants to
study groups. Quasi-experimental, historical, descriptive. correlational, and qualitative
are all nonexperimental studies. Historical research studies inspect past events like the
events leading up to AHIMA’s addition of the Certified Health Data Analyst (CHDA)

<!-- PDF page 147 -->

crecentiai. iNnesearcners concucting descriptive researcm collect ane afalyze Cala tO
describe the population characteristics (Huck 2012). In some big data studies. the entire
population is included in the study. Therefore, there is no sampling, either. Data results
typically include summary statistics (that is, mean, median, mode. range, and standard
deviation) and frequency calculations for data characteristics (for example, percentage of
males and females).

Correlational Research

The results of a correlational research study indicate the existence. direction, and
strength of the relationships between two numerical variables (Huck 2012). Results of
these studies can show that two variables are strongly or weakly related, or that they both
increase together (positive relationship) or one increases but the other decreases (negative
relationship). A variable is something that might have different values for different
people or in different situations (Huck 2012). Correlational studies cannot be used to
establish causation; only experimental studies can give strong evidence of cause and
effect (Layman and Watzlaf 2017). With correlational studies, it could be that some
variable outside the study caused the event. For example, researchers in a 2010
correlational study investigated the relationship between the patient’s comprehension of
their reasons for being admitted to the hospital from the emergency department (ED) and
their overall satisfaction with the care received (Downey and Zun 2010). Results
indicated that ED wait times were not a major determinant of their satisfaction with their
care (there was a weak correlation between ED wait time and their satisfaction with their
care), and that most would return to the ED if necessary.

Quasi-Experimental

Quasi-experimental studies are appropriate when the study variables cannot or should
not be manipulated (Forrestal 2016, 586). This could occur because study variables
cannot be changed (for example, age, race, gender) or should not be changed as they are
integral to the study (such as patients with certain diseases, facilities that are using an
HIE). Retrospective research, also called case control research, is quasi-experimental
because the phenomenon under study occurred in the past. These types of studies are
common in healthcare. Some examples of retrospective studies are researchers’
examining postoperative infection rates at a facility, calculating the rate of coding errors
for each medical coder, or evaluating the usage levels of EHRs from usage data collected
over the last five years. Other types of quasi-experimental studies are field studies and
natural experiments. A field study is done outside the laboratory or place of work. For
example, researchers could have observed nurses’ handwashing techniques in the field at
a one-day surgery center. During a natural experiment, researchers have no control over
the phenomenon under study. They do have the study planned but are waiting for the
event to occur naturally, such as a study to evaluate the effects of an increase in
physicians’ co-payments on primary care physician visits (Jakobsson and Svensson
2016). The natural experiment research plan includes gathering existing data on the
primary care physician visits then gathering data on the visits during the time frame of the
study (when the higher co-pays are in effect) and comparing them. It is easy to discern
that studies conducted to quantify the consequence of changing policies and procedures
are also natural experiments, as are studies that measure the facility's process for
restoring computer systems after a hardware system failure.

Clinical Outcomes Assessment

Healthcare outcomes are results, or what follows medical interventions by the providers
of care. Clinical outcomes assessment is “research that seeks to improve the delivery of
patient care by studying the end result of healthcare services,” also referred to as

<!-- PDF page 148 -->

outcomes analysis \Porrestal <V1i0, 9/ /). Niany Nealtiicare stucies are CONGUCTES [O assess
clinical outcomes. The information gained by these studies is very important to improving
quality of care along with controlling costs. The EHR affords new opportunities for
tracking and assessing patient data. The Health Resources and Services Administration
(HRSA), a resource for providers to aid in the development of their EHR, indicates that
there are four steps for measuring clinical processes and outcomes.

¢ Identify the intervention or processes for improvement.
© Select the appropriate measures to evaluate the focus of the assessment,
¢ Establish a baseline of current practices using the selected measures, and

¢ Monitor and reassess the outcomes once the changes have been made to determine
the effect on the outcomes (HRSA 2016).

The primary purpose of clinical outcomes assessment is improved patient care, which
is accomplished by providing information for clinical decision-making and evaluating
and improving the performance of clinicians. Clinical outcomes assessment data can also
be utilized as justifications for pay for performance and to assist potential patients in the
selection of a clinician.

IRB Processes and Procedures
Prior to conducting any type of research involving human subjects, researchers must
obtain institutional review board (IRB) approval from the IRB office where the study is
being conducted (HHS 2016). The IRB approval process provides review, oversight, and
guidance to the researchers and is mandatory for federally funded programs (AHIMA
2017). The Office for Human Research Protections (OHRP) of the Department of Health
and Human Services monitors compliance of IRB offices with the federal regulations
governing research with human subjects. Most institutes have their own IRB compliance
office and researchers might need to submit two IRB applications if they are not
conducting the study at their place of employment. For example. an educator wishing to
conduct research at a university hospital needs to apply to their university's IRB office
and the hospital’s IRB office. When applying for IRB approval, the researcher selects the
type of IRB application that is exempted, expedited. or requires a full board review.
Exempted applications would include using deidentified data such as past patient data
with all identifiers removed (that is, deidentified computer report). Expedited submissions
are used when the study potentially poses some risk to human subjects, and full board
review and approval submissions deal with studies not in the first two categories or
dealing with vulnerable subjects (21 CFR Parts 50 and 56: US Food and Dmg
Administration). Vulnerable subjects in the context of research studies are children.
pregnant women, human fetuses, neonates, mentally disabled individuals, those who are
educationally or economically disadvantaged, prisoners, or persons with incurable or fatal
diseases (21 CFR Parts 50 and 56: US Food and Drug Administration). The study
participants in these categories require additional consideration or protection. Whether the
research is exempted or not, researchers must obtain informed consent from the subjects
ifying that they understand the nature of the study, the study risks, and that the study
data will be deidentified. Participants should be informed that they may opt out of the
study at any time.

Check Your Understanding 7.1

<!-- PDF page 149 -->

Vidtcn tie terms With the appropriate Cescriptions.
a. Research
b. Applied research
c. Quantitative research
d. Qualitative research
e. Experimental research

1.____ Process aimed at discovering new information about a subject

2.___ Tests a theory by defining measurable variables and collecting and analyzing
data on those variables

3.____ Practical or clinical research

4.___ Research aimed at investigating nonnumerical observations such as images

5.____ Research conducted by randomly assigning participants to an experimental or

a control group
Answer the following questions.
6. Which type of research gives the strongest evidence of cause and effect?
a. Experimental
b. Nonexperimental
c. Correlational
d. Descriptive
e. Predictive
7. Which type of research examines the existence, strength. and direction of the
relationship between two numerical variables?
a. Historical
b. Evaluation
c. Correlational
d. Descriptive

Steps in the Research Process

There are fundamental steps that should be followed when embarking on research. For
clarification, these steps are illustrated for a hypothetical quantitative correlational study.
Before examining the research process, basic terminology related to the process steps
must be reviewed. As mentioned previously, a variable is an attribute that may have
different values. Quantitative studies have independent and dependent variables. As an
illustration, consider the research question “Does providing additional training on a new
EHR system increase the physicians’ utilization of the system at this facility?” The
independent variable is the variable that researchers believe will cause change in the
dependent variable, which is the variable being measured. In the case of the EHR
training. receiving the additional training (independent variable) is expected to cause a
change in the level of utilization of the new EHR system (dependent variable), which is
being measured. If the study results were graphed, the values on the x-axis would be the
independent variables and the y-axis values would be the dependent variable, usually
frequency values, because the value of y (level of utilization) is determined by the value
of x (did or did not receive the training).

The research process steps are illustrated for a hypothetical quantitative correlational
study. Initially, the quantitative researcher will generate a quantitative purpose statement,
which is a sentence that describes what the study is examining. and identifies the
independent and dependent study variables, the participants, and the study site. Research
textbooks should be consulted when defining the purpose statement, as many provide

<!-- PDF page 150 -->

Ttemipiates aS guidelines (WLreswebl “Vil, isd~iet). POr example, Wile folowing is 4a
template for a purpose statement:

The purpose of this study is to test (the theory) by relating (the independent
variable) to (the dependent variable) for (participants) at the (research site).
(Creswell 2011, 123)

For the correlational study, using the template. the purpose is to relate age (independent
variable) with number of ED visits (dependent variable) for patients (participants) at
Valley General Hospital (research study site; Creswell 2011).

Determine Research Question

Next, a quantitative research question will be generated. All quantitative studies have
one or more research questions. The research questions restate the research problem and
name the independent and dependent variables. participants. and research site, but with a
narrowed focus. This study uses a relationship research question. The research question
for this study is, “How does the age relate to the number of ED visits for patients at
Valley General Hospital during the study period?”

Some researchers might also advance hypotheses. which are their predictions of the
results that are often based on findings from their extensive literature review. The null
hypothesis indicates there is no association between the independent and dependent
variables (AHIMA 2017). The alternate hypothesis indicates there is an association
between the independent and dependent variables (AHIMA 2017). For this study, the
research hypothesis will be “The greater the age of the patient, the more ED visits they
will have at Valley General during the study period.” Formally. the null hypothesis is
tested as “There is no difference between age and number of ED visits at Valley General
in the study period.” The alternate hypothesis is tested as “There is a difference between
age and number of ED visits at Valley General in the study period.”

Define Study Variables and Their Data Types
Structured data collected for a study can have four levels of measurement: nominal,
ordinal, interval, or ratio (AHIMA 2017). Nominal and ordinal data are expressed in
categories, whereas ratio and interval data are continuous data (White 2016, 512). The
selection of data measurement levels for data representation is an important part of a
study because it determines what type of statistical tests can be conducted.

For this study, the independent study variable is age and the dependent variable is
number of ED visits. To further define age, the researcher must decide how to represent
the data for age. The researcher could use categorical ordinal age groups like 20-25
years, 26-30 years, and so on. Alternatively, age could be recorded as a continuous
number such as 20.5 years or 48 years. To simplify data collection, age will be a
continuous variable and number of ED visits will be a discrete counting number. Studies
also typically collect demographic data about their participants, so the researcher will add
two demographic variables to collect race and gender, and they will be nominal variables.

Identify Sample and Population

The population is the universe of phenomena. objects. people, or data under
investigation from which a sample is taken (AHIMA 2017). A sample is a group of
patients selected to represent the population and that sample is tested using inferential
statistics techniques that allow the researchers to make statements about the population’s
characteristics based on the sample’s characteristics (AHIMA 2017). For this study,
suppose the ED manager says that her staff is very busy but she will try to provide the
sample data for the study by having the staff collect data on 30 patients a day, with each
shift surveying 10 patients. Because it is always possible that the study sample is not

<!-- PDF page 151 -->

Tepresentaive Of the population, at tis point Gata should Oe OOtained On Mle age (or age
groups), gender, and race of all the ED patients seen during the study period.

Data Collection Methods
Types of data collection methods include census. sample. questionnaires (survey).
observation, and interviews. These are defined as follows.

e Census—A survey that collects data from all members of a population

¢ Sample—A subset of the population selected for study

© Survey—Self-reported research where the individual is the data source

© Observation—Method of collecting data by watching research participants

e Interview—Member of the population being studied responds to oral questions
(AHIMA 2017)

In the example, the study period is determined to be one year. Survey data can be
collected by emailing the survey to participants, calling the participants on the phone.
interviewing the participants. or sending them a link for a web-based survey. For this
study, a paper survey is used to collect data in the ED, and retrospective record reviews
are used to determine how many visits the patients in the sample have during the study
year. Researchers also need to decide how to handle return visits by people who have
already been surveyed. Researchers should decide if they want to collect a new form for
previously surveyed participants returning to the ED. For accuracy, data could be
collected each time a participant comes back. However, unless this is communicated to
the data collection staff in the ED, valuable data could be lost.

Data Collection Instruments

The data collection instruments provide the means for consistency in obtaining the data in
a required format (AHIMA 2017). For example, an instrument could be a web-based
online survey, or a paper form for the respondents to fill out. This is important because
data collection issues, such as failing to define the study variables. can result in unusable
survey responses. For this study, a query will be run to export the data for age, ethnicity,
gender, date, and time of the ED visit from the electronic ED registration system. The
data will be collected by the ED staff for at least 10 patients on each shift. Researchers
will enter the deidentified data into a Microsoft Excel spreadsheet. In this way, the online
survey can facilitate obtaining structured survey data for analysis.

Research Electronic Data Capture (REDCap) is a web-based platform that supports
different types of clinical and translational research, such as clinical trials, retrospective
studies, and building and managing surveys and databases (Harvey 2018). REDCap was
developed by a small group of clinical researchers at Vanderbilt University in 2004 to
facilitate single and multisite research studies. Due to its lightweight and easy-to-use
interface. REDCap has grown substantially to become a widely used research data
collection and management software solution. Researchers can obtain free access to the
REDCap software at no charge from nonprofit organizations that are REDCap
Consortium Partners. If the institution has already joined the REDCap Consortium, the
researcher will need to contact the institutional REDCap administrator to request a user
account. Many health institutions also provide seamless connection between the REDCap
software and the institutional EHR system through the Fast Healthcare Interoperability
Resources (FHIR) web service so that the researcher can pull structured EHR data
directly into the REDCap database. Since REDCap leveraged data standards, this service
has greatly improved interoperability with health records and fostered clinical and
translational research.

<!-- PDF page 152 -->

Check Your Understanding 7.2

Mark the answer as true or false.
1. The independent variable is the variable being measured.
2. The dependent variable is the one the researcher believes will cause a change.
3. Hypotheses are predictions of the study outcome by the researcher.
4. The sample is a subset of the population of interest in the study.
5. Survey data may be collected by emailing the survey, calling participants on the
phone. interviewing participants, or sending them a link for a web-based survey.
Answer the following questions.
6. Which is the data collection method for self-reported research where the individual is
the data source?
a. Survey
b. Observation
c. Interviews
d. Census
7. What is not a characteristic of the alternate hypothesis?
a. It is a statement of the researcher's working hypothesis
b. It is a prediction of the study outcome
c. It indicates no association exists between the independent and dependent
variables
d. It indicates an association exists between the independent and dependent
variables

Data Analysis

Data analysis is defined as “the methods that help to describe the facts, detect patterns,
develop explanations and test hypotheses” (AHIMA 2017). To conduct data analysis, the
reliability and validity of the data must be evaluated. The statistical analysis software
must be selected or purchased, and the statistics tests must be selected. After these
preliminaries, descriptive and inferential statistics can be generated using the statistical
software and the correct statistical tests.

Reliability and Validity

Research should be valid and reliable. Reliability of instruments indicates they give
similar results on repeated administrations of the test. Validity is the extent to which an
instrument measures what it is supposed to measure (AHIMA 2017). Internal validity is
a characteristic of the study design (Forrestal 2016, 588). Threats to internal validity
come from factors inside the study that interfere with proving that the study outcome is
the result of the independent variable (Forrestal 2016. 588). Common threats to internal
validity are due to

e History—A current event occurring during research affects the outcome

¢ Maturation—Subjects mature during study

« Testing—Taking repeated tests affects scores

e Instrumentation—Lack of consistency in data collection or changing instruments

© Statistical regression—Subjects selected due to extreme scores tend to have scores
that regress toward the mean with repeated observations

<!-- PDF page 153 -->

© Jiftetentia: seiecniomineivicuals seiecteG Wilh Certain Characteristics flor Contro:
and experimental groups
¢ Attrition of subjects—Subjects leave during the study

¢ Diffusion of treatment—Participants learn who is in the control group and who is in
the treatment group (Forrestal 2016, 588).

External validity threats come from outside the study, such as the selection bias where
the characteristics of the participants are so narrow that results cannot be generalized, or
the setting characteristics of participants that prevent generalization. For example. a study
of the challenges of underprivileged teenagers growing up on a Caribbean island would
have selection bias due to the specific selection characteristics and the unique setting that
would prevent generalization to all teenagers in the United States.

If the study instrument is the Excel data collection worksheet then validity could be
established by having the instrument reviewed by an experienced researcher, and by
conducting a pilot study using the instrument. To establish internal validity, the researcher
must control for confounding variables that could influence the study outcome, which
could be done by controlling for the common threats to internal validity, such as making
sure the data collection procedures are consistent and not selecting subjects with extreme
scores. With respect to external validity, the sample will be compared to the population of
ED visitors to determine if it is representative. However, it is still a small sample from
one ED for only one year, so this will be listed as a study limitation.

Select Statistical Analysis Software

Commonly used statistical software includes Microsoft Excel, Statistical Package for the
Social Sciences (SPSS), SAS. R software, Stata, and Python. The choice of software used
by the researcher may be limited by the research budget and the lack of availability of
more expensive software packages. Specifically. R and Python are free and widely used
in health informatics, Excel is moderately priced, and the remaining statistical analysis
software solutions require expensive licensing that must be renewed each year.
Nevertheless, for large data sets the licensed software provides many advantages in terms
of usability, ease of running the tests, and results output in a more usable format, such as
tables and diagrams.

Microsoft Excel

Microsoft Excel is a spreadsheet product that comes with the installations of Microsoft
Office for Windows or Macintosh computers (Microsoft 2023). There is a free Excel add-
in that can be enabled to easily conduct statistical tests. Many web-based survey tools,
such as SurveyMonkey and Qualtrics. offer users the ability to export their data to Excel.
Excel is a good choice for analyzing smaller data sets. See figure 7.1 for an example of an
Excel datasheet.

SPSS

The Statistical Package for the Social Sciences (SPSS) is an IBM product consisting of a
family of products for data analysis. reporting, import. and export. SPSS is widely used in
research and it supports imports and exports from a large variety of systems in many
different formats (SPSS 2023). There are three editions of SPSS: Standard, Professional,
and Premium. The Standard edition provides the basic analytics that would be used for
most projects. The Premium version is designed for enterprise-wide data analysis needs.
SPSS usage requires purchase of a license each year. SPSS can be used to perform
sophisticated statistical tests such as factor analysis; binomial, multinomial, and logistic
regression: and predictive analytics. SPSS has customers in the medical, academic.
insurance, banking, government, manufacturing, and survey and marketing fields.

<!-- PDF page 154 -->

Figure 7.1. Excel datasheet
> Expand/collapse Extended Description

Used with permission from Microsoft.

SAS

SAS®. Statistical Analysis Software, has a large set of integrated enterprise solutions for
performing advanced analytics, business and customer intelligence, data, decision,
performance, and risk management. SAS has a large programming language set that can
be used to load and analyze a large variety of data (SAS Institute Inc. 2023). It is used
globally and has a large user group. Uses in healthcare include studies on readmission,
health outcomes, and patient safety.

R software

R sstatistical software is a free open-source software program, based on the R
programming language developed at Bell Labs, which can import and export data to a
large variety of statistical software (R Development Core Team 2023). Currently. there
are many free resources for learning R (CRAN 2023). The software can be downloaded
and installed on the user’s computer with versions available for Windows, Mac OS, and
Linux operating systems. R has a significant learning curve because many of the
commands are entered at a command prompt, which might be unfamiliar to users.
However, there are many tools to assist the user such as a development environment
called RStudio that can be downloaded (RStudio 2023). There is also an active R user
community (Jackson 2014). In healthcare. R has been used to explore duplicate record
sets (Haenke Just et al. 2016). and to compare EHR incentive program attestations from
tural and urban facilities (Sandefer et al. 2015). Figure 7.2 shows the RStudio interface.

Stata

Stata data analysis and statistical software was developed by StataCorp. which also
publishes a peer-reviewed quarterly statistical journal focused on Stata use (StataCorp
2016). Stata provides basic and advanced statistical analysis and has a rich set of data
graphing tools. There are Stata products available to handle small, moderate, and large
data sets on Windows, Mac, and Unix platforms. Uses of Stata in healthcare include
predicting 30- to 120-day readmissions for Medicare patients (Ostrovsky et al. 2016) and

<!-- PDF page 155 -->

facuitating tie Geveiopment Of immovalive predictive moceis Geveloped for Caraiac
prevention studies (Barkhordari et al. 2016).

Python
Python is a high-level, general-purpose. object-oriented programming language that has
been widely used by data scientists. Due to its easy-to-learn features and rich resources of
libraries and tools, Python has become one of the most popular data science programming
languages. There are a number of Python libraries, three of which have been used
extensively for data science tasks. NumPy library is commonly used for processing large
dimensional data arrays: Pandas library provides convenient data manipulation and
analysis functions: and Matplotlib is a powerful tool for data visualization. In addition to
these data analysis features, Python is particularly good for development and deploying
machine leaming and artificial intelligence models and algorithms. Two major deep
learning tools, TensorFlow (2022) and PyTorch (Linux Foundation 2022). are also
developed in Python. For example, researchers (Attia 2019) used TensorFlow to develop
an artificial intelligence (AI) model that used electrocardiograph (ECG) to detect the
electrocardiographic signature of atrial fibrillation present during normal sinus rhythm.
More and more healthcare organizations have established institutional research
computing environments that support data analysis in Python. .

eee a
+e ° eae © E rmaeet meet ©
oem = nt they Cometo Be

ierumin QF - ome ** Stewm + -- ‘sume.
1 Vibrorycggptotz Ry Oh Cte Gevowrmere -
ota
iris 158 obs. of S veri.

boxp lot: Sepal .Lergth-Species dato-t
aleb- "Species", yleb-"Sepu’

onan

Come Fernie ate af
m tau. -

45 55 65 75

Figure 7.2. RStudio interface
> Expand/collapse Extended Description

Determine Statistical Formulas to Use or Statistical
Tests to Conduct

To select the correct statistical test for inferential statistics. the independent and
dependent variables’ data types and numbers must be considered, as well the purpose of
the study. A statistical textbook should be consulted, as failing to select the correct test

<!-- PDF page 156 -->

Can attect stucy validity (wWwiite 2Vi0, 215). Por exXamMpie, in the current example Of age
and number of ED visits there are two variables (bivariate), both of which are numbers.
The aim is to determine the existence and strength of a relationship between the two
variables, so Pearson's correlation is an appropriate test. Pearson's correlation generates a
value between —1 and +1 that indicates the strength and direction of the correlational
relationship. For example. a value of 0 indicates no relationship, whereas values of —1
and +1 indicate strong negative and positive relationships, respectively.

Compute Descriptive Statistics

Descriptive statistics are used to analyze study variables like age and number of ED
visits because they can describe the features of the data. but they are not used for
hypothesis testing. In many studies the descriptive (summary) statistics generated are
frequency distributions, and the mean, median, mode, standard deviation, and variance.

Measures of Central Tendency

Specifically, continuous variables can be analyzed using measures of central tendency,
which are the mean and median (White 2016, 520). The mean is the arithmetic average.
which is computed by adding up the values in the data set and dividing by the number of
values in the data set. The median is the middle value, which is computed by first
arranging the values from smallest to largest, then either picking out the middle value (if
the number of values is odd) or averaging the middle values (if the number of values is
even).

Outliers are values that have very high or very low values in comparison to the rest of
the values in the data set. Outliers can influence the mean to “move” toward the outliers.
If an outlier is very high, the mean will be artificially high. In this case the researcher
might wish to report the median instead of the mean because the median is not influenced
by outliers (White 2016, 520).

The mode is reported for categorical data. It is the most frequently occurring value. A
data set could have no mode, one mode, or many modal values. For example, the data set
{1, 2. 3, 4. 5, 6, 7, 7, 7} has one mode, which is the value 7, because it occurs the most
frequently (three times).

Measures of Spread

For continuous variables, the variance, standard deviation, and range are used to calculate
the spread of the data, which is the distance from the mean of the data set. Variance is
computed as the average of the square of the distance from the mean. The standard
deviation is calculated by taking the square root of the variance. The range is the
difference between the largest and the smallest value in the data set. For example. the
range for the data set {1, 2, 3, 4, 5, 6, 7} is 7—1, or 6.

Compute Inferential Statistics

Inferential statistics can be computed using rates and proportions or simple linear
regression or by computing a value for the strength of a relationship between two
variables or with other advanced statistical tests (White 2016, 526-530). For the example
under consideration in this chapter, a bivariate correlational test can be conducted in
Excel or SPSS to determine the strength and relationship between age and number of
visits to the ED per year.

Explicitly, the statistical test would be a Pearson's correlation test, which in Excel is
calculated with the CORRELL function. This function generates an r correlation
coefficient, which can be 1 (strong positive relationship), —1 (strong negative correlation),
or somewhere in between. In determining the strength of the relationships, the absolute
value of ris utilized and the closer to zero the weaker the relationships. For example, a

<!-- PDF page 157 -->

fFearson s Cormreiation fF Vaile OF ~V.%6 indicates a strong negative correiation, 4a value oF
0.85 indicates a strong positive correlation, and a value close to 0 indicates no correlation.
The conditions for the test are met because both age and number of ED visits are
numbers, and data have been collected for both variables.

Similarly, in SPSS the data must be prepared. which means that initially variables
loaded into SPSS need to be coded and labeled. Once the coding is done. SPSS has many
built-in functions and features that automatically generate output and graphs (Green and
Salkind 2013, 69). After loading the data, the user runs a bivariate correlation on age and
number of ED visits. The SPSS output window will display a correlations
table containing the Pearson’s r correlation value. which is .672 and the significance will
be given by Sig. (2-tailed) as .098. A significance value greater than .05 indicates there is
no statistically significant correlation between the variables. A significance value less
than or equal to .05 indicates there is a statistically significant correlation between the
variables, and variables that are related will increase or decrease together. For this test.
the significance is .098, which is much greater than .05 so the variables age and number
of ED visits are not significantly correlated. The conclusion is that age is not related to
the number of ED visits.

Check Your Understanding 7.3

Answer the following questions.
1. Which of the following description match the external validity?
a. Threats to the study like poor data collection instruments
b. Test instrument gives consistent results on repeated administration
c. Threats to the study such as selection bias
d. Extent to which an instrument measures what it is supposed to measure
Indicate whether each of the following is true or false.
2. SAS is a Microsoft product that can be used for data analysis and statistics.
3. SPSS is an IBM product widely used in research.
4. Python is a free open-source software program.
5. The type of statistical test is dependent on the data types of the independent and
dependent variables, the number of independent and dependent variables. and the
purpose of the study.

Advanced Data Analysis

Advanced data analysis is growing in popularity due to the amount of big data now being
analyzed in healthcare. Advanced data analysis includes trend, forecast, and predictive
analysis, as well as data mining and epidemiological applications of data analysis. Big

data are data sets so large that new tools for analysis are necessary to explore them
(Patena 2016, 750).

Trend Analysis

Trend analysis can be conducted with scatterplots (Green and Salkind 2013, 236). t-tests
(Green and Salkind 2013, 145), or one-way analysis of variance (ANOVA) testing (Green
and Salkind 2013, 163). Scatterplots are graphs that show correlation between variables:
the x-axis displays the independent variable and the y-axis shows the dependent variable.
Scatterplots are generated by most correlation tests. and the values of 0, -1, and +1
indicate no relationship. perfect negative relationship, and perfect positive relationship,

<!-- PDF page 158 -->

Tespectivery. ocatterpiots are excelent Vislalization tools anc are present in many
research studies. Figure 7.3 shows a scatterplot for hypothetical data on age and length of
stay in the hospital. Visual examination of this scatterplot shows an upward trend
indicating that as age in years increases so does length of stay in the hospital.

A t-test compares a mean to a test statistic to determine how they are related. It can be
used to compare current data to a company benchmark. For example. is the current
average ED wait time more or less than the facility's desired value of 40 minutes for ED
wait time? Trends can also be determined using an ANOVA test to compare two or more
means to see if they are equal, or if at least one of them is different. There are several
types of ANOVA tests. A commonly used ANOVA test is the one-way between-subjects
ANOVA, which should be used when there is one independent variable and one
numerical dependent variable (Huck 2012, 217). It is called one-way because only the
levels of one factor, the independent variable, are used when putting the participants into
the three groups. For example. if a participant takes a high, low. or no dose of Vitamin C
then the three levels of this factor are used to create the three groups according to level of
Vitamin C usage. The ANOVA test could then be conducted to determine if there was any
difference between the groups with respect to number of days to develop cold symptoms
(the dependent variable: Green and Salkind 2013, 163).

Age and Length of Stay

7.00 + ° °

2
8
°
°

Length of Stay (Days)
a w
8 8
°
°
°
°

2004 0 °

T
20 30 40 so 60 70
Age (Years)

Figure 7.3. Scatterplot for age and length of stay
> Expand/collapse Extended Description

The ANOVA test can indicate that two or more of the Vitamin C groups differ
significantly, but it does not indicate which of the two groups are different (Green and
Salkind 2013, 167). To determine which groups are different, an additional post hoc test
must be conducted. For example, Dunnett's C test is a post hoc comparison for the one-
way ANOVA test that is available in SPSS (Green and Salkind 2013. 168).

<!-- PDF page 159 -->

Preaictive Analysis

Predictive modeling is “a process used to identify patterns that can be used to predict the
odds of a particular outcome based on observed data” (AHIMA 2017). These input data
are usually historical as well as current data. Predictive analysis predicts future outcomes
and is often used for simulating future scenarios that help managers optimize their
outcomes. Researchers in a study designed to evaluate predictive and descriptive analysis
for use in optimizing nursing staffing patterns at a small rural hospital determined that
their predictive tools helped managers to maintain optimal nursing staffing levels
(Ramsey 2014). The use of predictive analytics is increasing because it can offer
managers a way to model what-if scenarios to select the best paths (Minsker 2015).

Forecasting
Forecasting is calculating or predicting some future event or condition through study and
analysis (AHIMA 2017). Forecasting in healthcare predicts health disease episodes or
health events like number of admissions, life expectancies, or disease outcomes for one
individual (Soyiri and Reidpath 2013). Forecasting is a commonly conducted test. For
example, SPSS has a Forecasting selection on the drop-down menu. Forecasting can be
performed using several mathematical models such as time series analysis, where data
collected over time are analyzed to find trends. cycles. and seasonal changes in the data.
One study described how forecasting was utilized to determine peak asthma times
(Soyiri et al. 2013). First, two years of retrospective data were collected from the
National Health Service in England on hospital admissions where the primary diagnosis
was asthma and the admissions occurred between January 1, 2005, and December 31,
2006 (Soyiri et al. 2013, 2). The binary dependent variable was days of peak demand for
admissions for asthma: that is, days when there were 40 or more asthma admissions
(Soyiri et al. 2013. 2). Data were analyzed with multiple regression to develop a
multivariate model to predict the days of peak demand for asthma visits to the ED.

Data Mining

Data mining is “the process of extracting and analyzing large volumes of data from a
database in order to find patterns in the data” (AHIMA 2017). Tools for data mining
include IBM SPSS data modeler, Oracle data mining, SAS Enterprise Miner, HP Vertica
Analytics Platform, and Microsoft Analysis Services. For smaller data sets. the R
statistical tool has data mining packages. Data mining has been used to explore family
history (Hoyt et al. 2016). to explore factors associated with decubitus ulcers (Dheeraj
et al. 2015), and to identify fall-related injuries (Luther et al. 2015).

Artificial neural networks (ANNs) are “predictive computer models that use interactive
learning to process multiple inputs in order to detect patterns” (AHIMA 2017). Thus, their
behavior is similar to the neurons of the human nervous system. ANNs have been used in
radiology, cardiology, and neurology (Hoyt et al. 2016, 2). Regarding data mining.
researchers used ANNs to analyze digital medical family history data on approximately
2.400 participants (Hoyt et al. 2016, 2). Results from data analysis with ANNs were
compared to previous cross-tabulation results for the same data, and they were
determined to be sufficiently correlated, indicating that ANNs are useful tools for
detecting patterns in data.

Researchers aiming to develop an improved model for predicting decubitus pressure
ulcers used R statistical software to compare the results from four data mining models on
four years of data (Dheeraj et al. 2015). The data mining models examined were logistic
regression, decision trees. random forests, and multivariate regression splines. Results
indicated that the random forest model, a special type of decision tree, was the most
predictive of pressure ulcers for this data set (Dheeraj et al. 2015).

<!-- PDF page 160 -->

etatistical text mining (oi-vi) Was Utilized [0 identily fali-reiatec injuries if OFins
(Luther et al. 2015). Data were collected for visits related to falls ( = 1,653) at the
Veterans Health Administration (VHA) ambulatory care clinics. Data from the VHA
EHRs were extracted for two days after the ambulatory clinic fall visit, and these data
were annotated by three clinicians to mark text related to the falls. A statistical software
package called RapidMiner was used to develop a statistical model that correctly
predicted 87 percent of the visits for falls (Luther et al. 2015). This result is important
because using data mining, persons at risk for falls can be more easily identified and
offered fall-prevention information (Luther et al. 2015).

Tools have been developed to support clinical text mining and clinical natural language
processing (NLP). cTAKES is an Apache open-source project built on the Apache
Unstructured Information Management Architecture (UIMA) framework for extraction of
information from unstructured clinical notes (Savova et al. 2010). MetaMap, developed
and maintained by the National Library of Medicine (NLM), aims to extract and map
biomedical text to the Unified Medical Language System (UMLS) Metathesaurus or
Concept Unique Identifiers (CUI) code (Aronson et al. 2008). MedTagger is developed
by the Open Health Natural Language Processing consortium that provides an open-
source clinical NLP pipeline based on the UIMA framework for rule-based information
extraction from clinical text (Liu et al. 2013). The Clinical Language Annotation,
Modeling, and Processing (CLAMP) tool is another clinical NLP toolkit that provides
state-of-the-art clinical NLP components for information extraction as well as a user-
friendly graphic interface (Soysal et al. 2018). MedSpacy is a newly developed Python
library for performing clinical NLP and text processing with the spaCy framework (Eyre
et al. 2021). It leverages the state-of-the-art functionalities and packages in Python and
could be easily adopted by people who are familiar with Python.

Epidemiological Applications

Epidemiological studies are concemed with finding the cause and effect of diseases
(AHIMA 2017). Public health informatics involves studying epidemiological data for
large numbers of people around the world. Finding a data mining tool that works in
remote locations can be challenging due to lack of reliable internet connectivity. R has an
EpiTools package that provides basic programming for epidemiological problems. EPI-
Info is freeware available from the Centers for Disease Control and Prevention (CDC)
that facilitates data collection, analysis, visualization, and reporting (CDC 2016). Using
this software. advanced statistical analysis and geographic information system mapping
can be quickly and easily accomplished. Additionally, it works well in remote locations
with sporadic internet connectivity (CDC 2016).

Check Your Understanding 7.4

Match the terms with the appropriate descriptions.
a. Scatterplots
b. Predictive analysis
c. t-test
d. ANOVA
: Graphs that show correlation
Compare two means of two data sets to determine the relationship (c)

1
2
3. Compare means of four data sets to determine the relationship
4

4. Calculating the odds of an outcome

<!-- PDF page 161 -->

4answer Ule rouowing questions.

5. Data mining is
a. The process of extracting large volumes of data to look for patterns
b. A test for bivariate relationships in quantitative variables
c. An epidemiological application for analysis
d.aandb

6. Health forecasting cannot predict
a. The number of admissions in the future
b. Life expectancies
c. Disease outcomes
d. The number of admissions last year

7. Which of the following is not a data mining tool?
a. SPSS Data Modeler
b. SAS Enterprise Miner
c. Microsoft Analysis Services
d. Microsoft Excel

Data Visualization

Data visualization refers to the representation of data pictorially with graphs and other
visual displays. Representing the data with graphs helps the researcher to get an overview
of the features of the data. Viewing graphs. it is easier to detect outliers, spot trends, and
see the skew of the data. When selecting the type of graph, recall that the data type
determines what graphs can be created. If categorical data were used. the bar chart. pie
charts, and frequency tables are appropriate.

Microsoft Excel

Under the Insert tab, Microsoft Excel provides a large array of graphs. After selecting the
data, the user can decide to use the Recommended Charts, or select from pie, bar. line or
PivotCharts. Pie charts can be created to show the percentage of the whole, such as the
percentages of medical specialties in the hospital (for example, OB/GYN, MED/SURG,
Cardiology). A line chart is a good choice for displaying large amounts of data over time.
PivotCharts can be used to summarize large amounts of data according to several factors.
For example, charges can be summarized by age and length of stay. Figure 7.4 shows a
PivotChart for total charges by payer class and age group.

<!-- PDF page 162 -->

eee Swe ey Tey oes ore oe Oe

60000
50000
40000
g = COMMERCIAL
° = GOV MNGD CARE
é 30000 = MEDICAID
£ = MEDICARE
e
20000 = MNGD CARE
SELF PAY
10000

20-40 41-60 Over 60
Payer Class

Figure 7.4. PivotChart of total charges
» Expand/collapse Extended Description

Used with permission from Microsoft.

SPSS

In addition to the aforementioned basic graphing suite, SPSS offers geospatial analytics,
bulk imports for large data sets, and reports that can be posted to the web. SPSS offers
visualization custom chart examples with details on how to perform the customization at
their website (IBM Corp. 2023). The IBM SPSS Modeler has added functionality that
allows users to create geospatial maps using their data. The visualization can be modified
by changing the coordinate system, displaying the data in layers, or generating
predictions of what will happen at a given location in the future such as disease
outbreaks.

R Software

Using R., the user can often create graphs with one line of code. In R, the command plot()
can be used to create a scatterplot. There is also a more advanced graphics package called
ggplot2 that can be installed to generate univariate and multivariate graphs for numbers
and categorical data in addition to the basic graphs available with the built-in package.

<!-- PDF page 163 -->

‘a

Measures Table View Data More Resources

Slobally, as of 5:54pm CET, 28 November 2022, there have been 637,404,847 confirmed ca
19, including 6,608,893 deaths, reported to WHO. As of 23 November 2022, a total of
Situation by WHO Region | — | om Ea [com | ons
Europe 20449440
Americas 101,482,467 -
Western Pacite sezreoe
—
‘South-East Asia 60,646,218 .
=

Figure 7.5. WHO COVID-19 dashboard as of November 28, 2022.
> Expand/collapse Extended Description

Used with permission from WHO.

Python

There are many visualization libraries available for Python, but Matplotlib has been the
most widely used library for plotting. Many data analysis libraries, such as Pandas, have
plotting functions based on Matplotlib. The latest release of Matplotlib is 3.5.1 as of
2022. Seaborn is another commonly used visualization library that produces more
aesthetically modern plots than Matplotlib. Plotnine is a Python version of ggplot2 in R.
The Gioplotlib toolbox is usually used for creating maps and plotting geographical data.

Dashboards

Dashboards are web-based portals that allow the user to display statistics and data from
multiple sources on one screen, which allows the data relationship to be more easily
visualized. Dashboards can be programmed to code areas that are failing (with different
colors) so that the user can quickly identify problem areas. Dashboards are becoming
more popular in healthcare and also are present on many government websites. Figure 7.5
presents World Health Organization (WHO) Coronavirus disease (COVID-19) from their
website. Health data scientists sometimes also use Python libraries, such as Dash and
Holoviz, to build a visualization dashboard to create a more interactive interface.

<!-- PDF page 164 -->

Check Your Understanding 7.5

Match the terms with the appropriate descriptions.

a. Excel
b. SPSS
c. R software
1.____ Microsoft spreadsheet tool that produces PivotCharts
2.____ Tool with Data Modeler for creating geospatial graphs
3.___ Free software that can create graphs from one line of code Indicate whether

each of the following is true or false.
Indicate whether each of the following is true or false.

4. Dashboards are portals that allow the user to display statistics and data from multiple
sources on one screen.

5. Excel integrates easily with R software.
6. A line chart is a good choice for displaying percentages of the whole.

Data Retrieval

Data retrieval is the process of obtaining data from a healthcare database (AHIMA
2017). Initially, researchers collect data that are then analyzed and stored in a data
repository. This repository could be a part of one of the statistical software packages
mentioned thus far, or it could be in a database system like Microsoft Access, Oracle.
DB2, or SQL Server. After the data are stored, users want to get the data out of the system
and use them for reporting, or export them to another system. The process of getting the
data out of the system is called data retrieval. To accomplish data retrieval, data
languages and tools must be used.

Languages and Tools

Data can be imported and exported from statistical software and other data repositories
using built-in tools. Data are loaded into the system with the built-in import function.
This can be done in one step by selecting the import function then picking the correct data
type from the ones listed on the statistical software’s drop-down menu. Common data
types for import are text or comma delimited files. To get the data out of one system, the
export functionality is used. For example. in SPSS, the data can be exported in a variety
of formats such as an Excel file or a Microsoft Access database. Other databases could be
connected as well, or the user can save the data file and import it manually to the other
system. For example. the SPSS Save Data pop-up menu lists a variety of file types that
can be imported such as SPSS, tab or comma delimited, Excel, dBase. Stata, and SAS.

SQL: Microsoft Access, Oracle, IBM DB2, SQL Server

The most common language used for data retrieval is Structured Query Language
(SQL). which is used to query relational databases to retrieve the data for display. The
basic principles for using SQL commands with databases were developed by IBM
(Dolezel 2015a). The syntax for the data retrieval commands is available in the database
documentation, and there are numerous resources that can assist the beginning database
reporter. Of course, the syntax of these statements used for retrieval will differ across the
systems, but Access, Oracle. DB2, and SQL Server all use a query language, which is a
language used for retrieving data from a database. and the retrieval statements are similar.
One SQL data retrieval query can be used to gather data from one or more tables located

<!-- PDF page 165 -->

im one or more Catabases, ana Ulese Galadases Could De if anotier Oulicing. town, Or
country. They can be small or large. or even, with some bridging tools installed, from a
different database vendor. Please refer to Chapter 5 for more details regarding SQL.

SPSS Data Explore Function

SPSS has a useful procedure called the Explore function. This procedure generates
summary statistics and boxplots, stem and leaf plots, and normality and spread plots for
quantitative variables. The advantage is that a variety of statistics are available using one
procedure. This is useful for experienced users as they can quickly check for data
skewness, examine normality tests. and glance at plots to see the shape of the data.
Because SPSS sends all output to the output window, the results of running the Explore
procedure can easily be saved for later review. However, the beginning SPSS user might
find the multipage output to be overwhelming, so more value could be derived from
doing these tests individually.

Check Your Understanding 7.6

Indicate whether each of the following is true or false.

1. Popular database systems. such as Microsoft Access, Oracle, and DB2 use SQL to
manipulate database.

2. SPSS has an Explore function that will generate summary statistics and several
useful graphs.

Data Reporting

Healthcare data analysis typically generates multiple reports that can be evaluated for
performance monitoring, trend analysis, and other related quality improvement and
management activities. Microsoft Excel is often used for graphing and to create Pivot
tables. Users with large data sets or databases in several geographic locations might wish
to purchase a commercial reporting system.

Tables, Charts, and Figures from Statistical Software

Results

Table, charts, and figures from statistical software results can be exported to PDF files,
Microsoft Word documents, or Microsoft Excel. The exported data can be used for
reporting or as input for further analysis in another system. For example, Excel data on
length of stay by diagnosis-related group can be imported into SPSS and analyzed to
determine if any trends exist. Users wishing to select just one graph for use as a document
or Microsoft PowerPoint will find this ability present in almost all of the statistical
software packages. In the SPSS output window, chart images are selectable and they can
be copied as images and pasted into a Word document. Excel graphs, tables. and
PivotCharts are easily copied to a document as well.

Reporting Software

Many database management systems have their own built-in reporting software.
However, most of these systems are designed to be used by the database administrators
for monitoring and maintenance. For that reason, an important first step before writing
any code or using any reporting tools is understanding what data and databases a facility
has available. This can be found in the metadata catalogs for the database system.

<!-- PDF page 166 -->

Metadata 1s imormation about tle Gala if tle Gatabase, typically Mdifltainec at tie
system level and the user level (Dolezel 2015b). It is essential that the user contact the
database administrator (DBA) who is assigned to their project prior to designing a report
and work with them to explore the metadata. Metadata information includes the names of
all tables. objects, fields. indexes, primary and foreign keys, usernames, and privileges for
the database. To create a report, it is best to work with the DBA to identify the
table names and fields needed to query for your report. The DBA can also help
informatics specialists to optimize queries and in particular the queries where data comes
from two or more tables, called table joins, giving attention to not causing the database to
become bogged down.

Users with large databases and heavy reporting needs often decide to purchase a
separate reporting system from a vendor such as Crystal Reports by SAP, Microsoft SQL
Server Reporting Services, and IBM’s Hyperion system. Database reporting can also be
conducted using Microsoft Access reporting wizards and the SQL command line. The PC
user can import Excel data for a report and print or save the report output.

Presentation Software

Presentation software is used to disseminate ideas at conferences and during lectures. The
use of graphs and text allows speakers to convey the main points of their study to their
audience. In particular, the tables and graphs from a data report, together with statistical
software results. can be used in reports or in presentation slides. Adding a data
visualization element to a presentation is a way to engage the audience. Copying and
pasting data results to the presentation provides a quick, easy way to summarize a large
amount of information in an understandable format. PivotCharts are especially useful for
summarizing large amounts of complex data. Attendees at a presentation can get PDF
copies of the presentations for later review.

Recommending Organizational Action

An inventory of all the knowledge repositories to record the name, location, user base.
administrator, and content of the repository can provide a useful index to the current data
stores. For example, PubMed may be used as a knowledge repository. The content should
be specified down to the level of the data dictionary details of each data element in each
repository. Data from the knowledge repository inventory should be placed in an
enterprise-wide knowledge management metadata database so that it can be tracked and
updated on a regular basis. This step is essential to understanding the data stored in each
system.

Second, the report names, report content, when they are run. who requested the report,
and how the results are disseminated should add to the metadata utilized by the healthcare
facility. Recording the information about the facilities reports is important, as this can
help top management identify issues with data integrity as well as issues with reports.
Specifically, it is common for the queries that underlie these reports to summarize the
detailed data in such a way that the summation misrepresents the actual data. This could
result from misusing a database function, errors in the query code, or data type
conversion issues (for example. number stored as character incorrectly converted).
Decisions based on misrepresented data are likely to be incorrect.

Another frequent issue in complex reporting involving the same data element being
stored in multiple locations is that the data are not updated in the same way in all
locations. In the simplest case. this could occur when two departmental systems update
the same field and the data then flow into the EHR. A second way that data integrity can
be compromised occurs when data marts are used. To understand this, it is important to
know that running large queries for reporting slows down a database. Moreover, an error

<!-- PDF page 167 -->

in the cocing OF te oWL reporting query Can even cause tle Gatadbase processing [0
effectively be hung up with nothing being run. To facilitate reporting while not affecting
database performance, a data mart is created for reporting. For example, the accounting
department might want to see specific data from multiple tables in several databases, but
they do not want to run 20 queries to do this. The DBAs will create a data mart (that is,
set of tables) for use by the accounting department for reporting. The benefit here is that
accounting users can efficiently run their reports with little or no access to the main
database tables, but they cannot make any changes to the data. Of course, the downside is
that the DBAs have to put data into these tables frequently or the data become old, and
this creates the problem originally mentioned of updates running against several data
marts not updating the data the same way or at the same time. In fact, if the lag in
updating is great enough, one department could make uninformed decisions that flow into
another department's data mart and wipe out the original data.

Case Study: Quantitative Study

Using surveys to collect and analyze data from a pool of respondents is a
common quantitative research method. In Price et al.’s (2020) study, a
national survey in the UK was undertaken to evaluate the impact of COVID-
19 on neurosurgical oncology services and to explore changes in normal
multidisciplinary team decision-making compared with the pre-COVID-19 era
to investigate whether patients were denied access to surgery. Read this
study and learn what information is collected in a national survey and how
the collected data were analyzed to answer the research question.

Case Study: Electronic Health Records for

Research

Since the Health Information Technology for Economic and Clinical Health
(HITECH) Act was signed into law in 2009, most health care organizations in
the US have adopted EHR systems. The volume of EHR data has increased
dramatically in recent decades. The EHR has been used by researchers to
conduct clinical and translational research and has been a major focus of
health informatics research.

Chapter 7 Review Exercises

Match the research type with its description.
a. Quantitative
b. Qualitative research
c. Mixed methods
d. Retrospective
1. Tests a theory by defining measurable variables and collecting and analyzing
data on those variables

2. Case control study examining past events

<!-- PDF page 168 -->

2. etucy with Doll open anc closed questions

4. Nonnumerical data are analyzed to investigate group interactions

Indicate whether the following statements are true or false.

a. When conducting research, the HIPAA privacy rule’s minimum necessary standard
must also be followed even when the use of the patient information is authorized or a
waiver has been granted.

b. Research must be compliant with state laws and must be IRB approved.

c. The alternate hypothesis states that there is no difference between the independent
and dependent variable.

d. The researcher should always check to see if the sample is similar to the population.

Discussion
5. A study on the correlation between age and hours of social media use per week is

being conducted among physicians at your hospitals. Apply the steps in the research
process to this study:

Determine the research question

State research hypotheses

Define study variables and their data types

Identify sample and population, data collection

© Conduct data analysis

For each step, state in one or two sentences what you would do at that step.

6. Discuss the role of the EHR in healthcare research and give at least two examples.

7. Select two statistical data analysis tools mentioned in the chapter that would be
suitable for data mining on large amounts of quantitative data. Describe why you
selected those tools with respect to their data collection, data analysis, and data
graphing functionalities.

8. Select four data visualization tools mentioned in the chapter. Create a table listing
their advantages and disadvantages.

<=3—__—_

21 CFR Parts 50 and 56: U.S. Food and Drug Administration. FDA Policy for Protection
of Human Subjects. 1991.

45 CFR 46.111(a)(7): Research—Protection of human subjects, including protecting
confidential information. 2006.

45 CFR 164.502(b): Minimum necessary requirement. 2016.

45 CFR 164.514(d): Other requirements relating to uses and disclosures of protected
health information. 2016.

AHIMA. 2017. Pocket Glossary of Health Information Management and
Technology. Sth ed. Chicago: AHIMA Press.

Aronson, A. R.. J. G. Mork, A. Névéol, S. E. Shooshan, and D. Demner-Fushman. 2008.
Methodology for creating UMLS content views appropriate for biomedical natural
language processing. AMIA Annual Symposium Proceedings 2008:21—25.

Attia, Z. I., P. A. Noseworthy, F. Lopez-Jimenez, S. J. Asirvatham, A. J. Deshmukh, B. J.
Gersh, R. E. Carter, X. Yao, A.A. Rabinstein, B. J. Erickson, S. and Kapa. 2019. An
artificial intelligence-enabled ECG algorithm for the identification of patients with

oo 0 0

<!-- PDF page 169 -->

atrial fibrillation Guring sinus rhythm: a retrospective analysis of outcome prediction.
The Lancet, 394(10201): 861-867.

Barkhordari, M., M. Padyab, F. Hadaegh, F. Azizi, and M. Bozorgmanesh. 2016. Stata
modules for calculating novel predictive performance indices for logistic models.
International Journal of Endocrinology and Metabolism 14(1):1—5. doi:10.5812/1
em.26707.

Centers for Disease Control and Prevention (CDC). 2016. “EPI-Info.” https://www.cde.g
ov/epiinfo/index html.

Centers for Medicare and Medicaid Services (CMS). 2016. “Medicare Chronic

Conditions Dashboard: Regional level.” https://www.cms. gov/Research-Statistics-D

ata-and-Systems/Statistics-Trends-and-Reports/Dashboard/Chronic-Conditions-Regio
n/CC_ Region Dashboard.html .

Cochran, G. L., L. Lander, M. Morien, D. E. Lomelin, C. Reker, and D. G. Klepser.
2015. Consumer opinions of health information exchange, e-prescribing. and personal
health records. Perspectives in Health Information Management (Fall):1—12.

Comprehensive R Archive Network. 2023. www.cran-rstudio.com.

Creswell, J. W. 2011. Educational Research: Planning, Conducting, and Evaluating
Quantitative and Qualitative Research. 4th ed. Upper Saddle River, NJ: Pearson.

Department of Health and Human Services (HHS). 2016. “Institutional review boards
(IRBs).” http://wwwhhs gov/ohrp/.

Dheeraj, R.. S. Xiaogang. PA. Patrician, L.A. Loan, and M. S. McCarthy. 2015.
Exploring factors associated with pressure ulcers: A data mining approach.
International Journal of Nursing Studies 52(1):102—111. doi:10.1016/j.1jnurstu.201
4.08.002.

Dolezel, D. 2015a. How to use relational databases: Data retrieval with Structured Query
Language. Journal of AHIMA 86(11):22-27.

Dolezel, D. 2015b. Metadata offers roadmap to structured data. Journal of AHIMA
86(2):4446.

Dolezel, D., and J. Moczygemba. 2015. Implementing EHRs: An exploratory study to
examine current practices in migrating physician practice. Perspectives in Health
Information Management Winter: 1-15.

Downey, L. V., and L. S. Zun. 2010. The correlation between patient comprehension of
their reason for hospital admission and overall patient satisfaction in the Emergency
Department. Journal of the National Medical Association 102:637-643.

Eyre, H., A. B. Chapman, K. S. Peterson, J. Shi, P.R. Alba, M. M. Jones, T. L. Box, S.
L. DuVall, and O. V. Patterson. 2021. Launching into clinical space with medspaCy:
Anew clinical text processing toolkit in Python. AMIA Annual Symposium
Proceedings 2021:438-447.

Forrestal, E. 2016. Research Methods. Chapter 19 in Health Information Management
Concepts Principles, and Practices, 5th ed., edited by P. Oachs and A. Watters.
Chicago: AHIMA Press.

Green, S. B., and N. J. Salkind. 2013. Using SPSS for Windows and Macintosh, 6th
ed. Upper Saddle River, NJ: Pearson.

Haenke Just, B.. D. Marc, M. Munns, and R. Sandefer. 2016. Why patient matching is a
challenge: Research on Master Patient Index (MPI) data discrepancies in key
identifying fields. Perspectives in Health Information Management (Spring):1—20.

<!-- PDF page 170 -->

Marvey, L.A. 2Vis. hoi/Lap: Wed-based soltware for all types of Gata storage and
collection. Spinal Cord 56:625.

Health Information Technology for Economic and Clinical Health (HITECH) Act of
2009. 42 USC sec. 139w-4(0)(2).

Health Resources and Services Administration (HRSA). 2016. “How do we measure
and improve clinical processes and outcomes?” http://www _hrsa.gow/healthit/toolbo
w/ruralhealthittoolbox/patientquality/measureprocesses.html.

Hoyt, R., S. Linnville, S. Thaler, and J. Moore. 2016. Digital family history data mining
with neural networks: A pilot study. Perspectives in Health Information
Management (Winter):1—14.

Huck, S. W. 2012. Reading Statistics and Research. Boston: Pearson Education.

IBM Corp. 2023. IBM SPSS Statistics for Windows [Computer software]. Armonk.
NY: IBM Corp.

Jackson, J. 2014. R programming language gaining ground on traditional statistics
packages. PC World (August 20).

Jakobsson, N., and M. Svensson. 2016. The effect of copayments on primary care
utilization: Results from a quasi-experiment. Applied Economics 48(39): 3752-3762.
doi: 10.1080/00036846.2016.1145346.

Layman, E. J., and V. J. Watzlaf. 2017. Health Informatics Research Methods:
Principles and Practice. Chicago: AHIMA Press.

Linux Foundation. 2022. PyTorch. https://pytorch.org/.

Liu, H., S. J. Bielinski, S. Sohn, S. Murphy, K. B. Wagholikar, S. R. Jonnalagadda, K. E.
Ravikumar, S. T. Wu, I. J. Kullo, and C. G. Chute. 2013. An information extraction
framework for cohort identification using electronic health records. AMIA Summits
Translational Science Proceedings.149-153.

Luther, S. L., J. A. McCart, D. J. Berndt, B. Hahm, D. Finch, J. Jarman, P. R. Foulis, W.
A. Lapcevic, R. R. Campbell, R. I. Shorr, K. M. Valencia, and G. Powell-Cope. 2015.
Improving identification of fall-related injuries in ambulatory care using statistical
text mining. American Journal of Public Health 105(6):1168—1173. doi: 10.2105/AJ
PH.2014.302440.

Microsoft. 2023. Excel [Computer software]. Redmond, WA: Microsoft.

Minsker, M. 2015. Peek into the future. CRM Magazine 19(4):22-26.

Ostrovsky, A.. L. O°Connor, O. Marshall, A. Angelo, K. Barrett, E. Majeski, M.
Handrus, and J. Levy. 2016. Predicting 30- to 120-day readmission risk among
Medicare fee-for-service patients using nonmedical workers and mobile technology.
Perspectives in Health Information Management (Winter):1—20.

Patena, K. 2016. Employee Training and Development. Chapter 24 in Health
Information Management Concepts Principles, and Practices, Sth ed, edited by P.
Oachs and A. Watters. Chicago: AHIMA Press.

Potter, A. J.. M. M. Ward, N. Natafgi, F. Ullrich, A. C. McKinney, A. L. Bell, and K _J.
Mueller. 2016. Perceptions of the benefits of telemedicine in rural communities.
Perspectives in Health Information Management (Summer):1—13.

Price, S. J., A. Joannides, P. Plaha, F. T. Afshari, E. Albanese, N. U. Barua, H. W. Chan,
G. Critchley, T. Flannery, D. M. Foutain, and R. K. Mathew. 2020. Impact of COVID-

19 pandemic on surgical neuro-oncology multi-disciplinary team decision making: A
national survey (COVID-CNSMDT Study). BMJ Open 10(8):e040898.

<!-- PDF page 171 -->

i Vevelopment Core ieam. -Ul5. it: 4 Language and nvironment jor Statisticat
Computing. Vienna. Austria: The R Foundation for Statistical Computing. http://ww
w.gbif.org/resource/8 1287.

Ramsey. K.S. Using Predictive and Descriptive Models to Improve Nurse Staff
Planning and Scheduling [Master's thesis]. University of Tennessee, 2014
trace.tennessee.edu/cgi/viewcontent.cgi?article=4033 &context=utk_gradthes.

RStudio. 2023. Welcome to R Studio. https://www-tstudio.com/.

Sandefer, R. H., D. T. Marc, and P. Kleeberg. 2015. Meaningful use attestations among
US hospitals: The growing rural-urban divide. Perspectives in Health Information
Management (Spring):1—10.

SAS Institute, Inc. 2023. Statistical Analysis Software (Version 9.4). Cary, NC: SAS
Institute, Inc. http://www-sas.com/en_us/industry/health-care-providers html.

Savova, G. K., J. J. Masanz, P. V. Ogren, J. Zheng, S. Sohn. K. C. Kipper-Schuler, and
C. G. Chute. 2010. Mayo clinical Text Analysis and Knowledge Extraction System
(cTAKES): Architecture, component evaluation and applications. Journal of
American Medical Informatics Association 17(5):507-513.

Soyini, I. N., and D. D. Reidpath. 2013. An overview of health forecasting.
Environmental Health and Preventive Medicine 18(1):1—9. doi: 10.1007/s12199-0
12-0294-6.

Soyiri, L. N., D. D. Reidpath, and C. Sarran. 2013. Forecasting peak asthma admissions
in London: An application of quantile regression models. International Journal of
Biometeorology 57(4):569-578. doi:10.1007/s00484-012-0584-0.

Soysal, E., J. Wang. M. Jiang, Y. Wu, S. Pakhomov, H. Liu, and H. Xu. 2018. CLAMP—
A toolkit for efficiently building customized clinical natural language processing
pipelines. Journal of the American Medical Informatics Association 25(3):331-
336.

SPSS. 2016. IBM Analytics. http://www.ibm.com/analytics/us/en/technology/spss/.

StataCorp. 2016. “Resources for learning Stata.” http://www.stata.com/links/resources-
for-learning-stata/.

TensorFlow. 2022. https://www.tensorflow.org/.

Wang, Y., L. Wang. M. Rastegar-Mojarad. S. Moon, F. Shen, N. Afzal, S. Liu, ¥. Zeng.
S. Mehrabi, S. Sohn, and H. Liu. 2018. Clinical information extraction applications: A
literature review. Journal of Biomedical Informatics 77:34-49.

White, S. 2016. Healthcare Data Analytics. Chapter 17 in Health Information
Management Concepts Principles, and Practices, 5th ed., edited by P. Oachs and A.
Watters. Chicago: AHIMA Press.

ADDITIONAL RESOURCES

45 CFR 160.502: Uses and disclosures of protected health information: General rules.
2016.

Absten, J. 2016. Tools and technologies. Industrial Engineer 48(2):56-57.

ComputerWorld. 2016. “Learning R for beginners with our PDF.” http://www.computer
world.com/article/2884322/learn-1-programming-basics-with-our-pdf html.

:

<!-- PDF page 172 -->

iibDusinessodge. 2Vlo. oYLUourse—Lesson 5: selecting data. —
www-sqlcourse.com/select.html.

Lau, F. Y. 2004. Toward a conceptual knowledge management framework in health.
Perspectives in Health Information Management 1:8.

National Library of Medicine. 2010. “Comparative effectiveness research (CER).” http
s2//www.nlm.nih gov/hsrinfo/cer. html

Sheridan, P. T., V. Watzlaf, and L. A. Fox. 2016. Health information management leaders
and the practice of leadership through the lens of Bowen theory. Perspectives in
Health Information Management (Spring):1—36.

The Complete ggplot2 Tutorial. http://r-statistics.co/Complete-Ggplot2-Tutorial-Part]-W
ith-R-Code.html

Wickham, H. and G. Grolemund. 2016. R for data science: import, tidy, transform,
visualize, and model data. “O’Reilly Media, Inc.”.
