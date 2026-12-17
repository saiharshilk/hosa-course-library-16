# Chapter 1: Overview of Health Informatics and Healthcare Data

Source: https://archive.org/details/introduction-to-health-informatics-third-edition-ahima/page/n233/mode/2up

PDF pages: 1–12 (12). Text recovered by OCR (tesseract) because the PDF's own text layer is scrambled; expect recognition errors.

<!-- PDF page 1 -->

Chapter

Overview of Health Informatics & Healthcare Data
By Bambang Parmanto, PhD

Learning Objectives

e Define health informatics and how it relates to the emerging field of data science
¢ Discuss the health data life cycle

¢ Describe the drivers behind health informatics

e Examine the unique challenges of health informatics

¢ Interpret the health informatics core competencies

e Articulate the transformation of data into knowledge and wisdom

—<—_—_\

Data

Data acumen

Data literacy

DIKW pyramid
Health data science
Health informatics
Information
Knowledge
Semantic gap
Wisdom

Introduction

<!-- PDF page 2 -->

fieaitn informatics (fii) is becoming af icreasingly important component Of Mhealticare
due to the digitization of healthcare processes. The field emerged as a discipline in the
1960s, at which time it played only a niche role. However, current challenges faced by the
healthcare system have led to it taking on a more central role. One specific challenge to
healthcare that the HI field can address is the digitization of the healthcare process. which
requires health information systems to capture. store. retrieve. and exchange information
related to every aspect of healthcare. Health informatics plays a key role in the
development, implementation, and evaluation of such systems. Moreover, digitization of
the healthcare process also has generated large amounts of complex data that need to be
transformed into information and knowledge. Health informatics is key to enabling this
growth of medical knowledge, which has resulted in novel treatments and interventions.
These new treatments and interventions, in tum, require additions to the informatics
infrastructure to foster their implementation. Health informatics implements and
evaluates the informatics infrastructure to support novel treatments and interventions.

Health informatics is an interdisciplinary field. involving fields such as computer and
information sciences, medicine and health sciences, and management sciences. Many
definitions of HI can be found in published literature and all over the Internet, but it is
challenging to find a succinct definition. However. it is important to provide a definition
that serves as a common frame of reference for the discussions in this book. Such a
definition should clearly delineate which areas are and are not part of the field as well as
define the relationship between HI and other related fields. The definition that we use is
drawn from the conceptual model from the 2016 ACMI Winter Symposium (Payne et al.
2018). The adapted model is presented in figure 1.1.

Health informatics is the field concerned with health data acquisition, management,
representation, and transformation into knowledge that can subsequently be translated
into novel health interventions or new healthcare processes. Figure 1.1 illustrates the
complete cycle of HI that includes data transformation to knowledge on the right side of
the diagram and the process developing. implementing, and evaluating tools for health
intervention on the left. The right side of the cycle represents the growing field of health
data science. Health data science focuses on transforming health data into knowledge
that can be used for making a decision. Both health data science and HI transform data
from the world into knowledge (Payne et al. 2018). This has led to the perspective that HI
and health data science are the same thing (Ohno-Machado 2013; Fridsma 2018: Payne
et al. 2018). As you can see in figure 1.1, HI is a broader field that includes health data
science. Health informatics does not stop with the discovery of new knowledge; it also
uses knowledge to create interventions and tools that affect the world.

Health informatics harnesses the power of digital technology and applies methods from
computer science, information science, and cognitive science for the acquisition, storage.
retrieval, use, and sharing of health data, information, and knowledge. The evolution of
the HI field follows the pattern of evolution in the field of computing and information
technology. In the early stages of HI’s evolution, it was primarily focused on the basic
recording of medical and healthcare data and organizing those data so that they could be
retrieved easily to support daily operations. The HI field was dominated by activities
related to the development, implementation, and evaluation of new tools and software
systems to support healthcare delivery. Looking at figure 1.1, it focused on the left side of
the diagram from the “implement” to “healthcare process” steps.

<!-- PDF page 3 -->

Health Informatics

Healthcare Process
Health Interventions

Evaluate | | Data
; -
Health Informatics and Health Data Science
Data Science Process Cycle

¥

Implement Information

x

Knowledge «<

Figure 1.1. Relationship between health informatics and data science in data and
knowledge life cycle

» Expand/collapse Extended Description

However, as software systems and tools such as electronic health record (EHR)
systems became universally adopted and most aspects of healthcare became digital, and
the amount of data accumulated from healthcare process grew, the focus of HI evolved.
Today, not only the volume of data, but also the rate of increase in the volume of data
continues to accelerate. These developments have led to a shift in emphasis of HI from
the left side to the right side of the cycle shown in figure 1.1.

Overview of the Book Using the Health Data
Life Cycle

This chapter provides an overview of HI as a discipline using a different view of the
health data life cycle as illustrated in figure 1.2. This chapter also provides an overview of
the contents of the book. The purpose is to give a general idea about how health data are

generated, recorded, managed, transferred. and transformed into information and
knowledge for decision-making. ge4

<!-- PDF page 4 -->

(A) .
———>
(8)
tf (E)
Other [ie
SOUEES Machine Predict
Digital Health Learning —_—e rediction

Figure 1.2. Health data cycle and information system infrastructure
» Expand/collapse Extended Description

All of the steps in the health data life cycle have to be managed using health
information systems. As illustrated in figure 1.1 on the left side of the cycle, new
interventions or healthcare processes need to be implemented and supported by health
information systems. Implementation and evaluation of health information systems are
important roles of HI. In fact, as mentioned earlier, in the early stages of HI as a field,
implementation and evaluation of health information systems were the main component
of HI. Implementing healthcare information systems is an important component of HI.
This topic is covered in Chapter 4, Implementing Healthcare Information Systems.

The health data life cycle starts with data acquisition when a patient visits a healthcare
provider. In figure 1.2, this start of the health data lifecycle is labeled as (A). More health
data will be generated in the future by individuals as they go about their daily lives when
they use wearable devices or smartphones to record their physical activities (B). This
topic is covered in Chapter 14, Technology for Digital Health: Telemedicine and Mobile
Health Systems. One of the unique aspects of data in HI is that it involves standards,
including vocabulary standards that assign meaning to the data (C in figure 1.2). This is
important when we discuss transformation of data into information, which is covered in
Chapter 3. Health Care Standards, Classification Systems, and Healthcare Information
Exchange. Part of the healthcare information will be sent to entities such as insurance
companies for payment and reimbursement, while other parts will be sent to a healthcare
information exchange for population health data aggregation and analyses. Data exchange
and interoperability are essential in HI because health data need to be transferred from
one entity to another as part of the healthcare process (reimbursement, reporting.
monitoring, and so on). Because of this, standards are a very important topic in HI.

Patient data and healthcare transactions are usually recorded using an information
system that is called an EHR system. This is illustrated in (D) in figure 1.2. EHR is a
general term to refer to any information system that is used to manage patients health
data, ranging from billing to medical history. The topics related to EHR and clinical
information systems are covered more extensively in Chapter 2, Electronic Health

<!-- PDF page 5 -->

sxecores ane Uilnical information ystems. reaith Calta management, mciucing Crit.
involves the process of storing and organizing data, which is usually handled using
database systems. Relational database systems have been used in the healthcare industry
for several decades. and new types of database systems (for example. NoSQL and object
oriented) that can store more complex data involving imaging and physiological sensors
are increasingly used for modern healthcare applications. Most healthcare data
transactions are recorded using database management systems. Understanding how data
are organized in the database is an important concept discussed in Chapter 5,
Understanding Databases. The transactional data must be aggregated and combined
before being analyzed.

HI is increasingly becoming a science that transforms data into knowledge moving
beyond the basic traditional role of acquiring, storing, and retrieving health data. As more
and more data continue to accumulate. the challenge has shifted from recording
transactional data to analyzing data and turning it into information that can be used for
making decisions (E). The challenge lies in how to organize data so that they can be
analyzed using methods such as machine learning. This topic is discussed in Chapter 8.
Introduction to Data Science. One of the core issues in data science is how to integrate
data from various sources and to aggregate, clean. and match data from disparate sources.

Once the data are integrated and wrangled, they are ready for analysis. The analyses
can be done using statistical tools or machine learning. One of the most powerful tools in
turning data into information and knowledge is machine learning. This topic is discussed
in Chapter 9, Data Analytics and Machine Learning). The main purpose of data analysis
and machine learning prediction is to support decision-making. The relationship between
HI and decision-making is discussed in Chapter 7, Introduction to Research.

As illustrated in the health data life cycle in figure 1.2, patient data in a healthcare
system move from one department to another, and often from one institution to another
for payment or reporting. Patient data can also be combined with other related data that
come from other sources or be combined with other population data using location or
other demographic characteristics. To make a decision and during analytical phases, data
need to be linked and aggregated. All of these data movements and transformations need
to be managed to ensure data integrity. The process of managing availability, integrity,
and security of the data is called data governance, which is discussed in Chapter 12, Data
Governance.

Protecting the privacy and confidentiality of patients is one of the main issues in HI.
Protection of patient privacy and confidentiality involves the technical aspects related to
health information system security and the other aspects governing patient privacy. The
privacy of health information systems is discussed in Chapter 10, Privacy for Health
Information. Chapter 11, Security for Health Information, covers security. Health data
and new methods that are effective in addressing big data such as machine learning also
engender new challenges such as susceptibility to implicit biases that can potentially have
serious implications in decision-making. Ethics touches every component and step in the
health data life cycle. Chapter 13, Ethics. discusses issues of ethics in HI.

Check Your Understanding 1.1

1. Which one of these activities is not part of health informatics?
a. Transforming of data into knowledge
b. Developing tools to support translation of knowledge into new intervention

c. Data acquisition, management, and representation
d. Collecting financial and administrative data

<!-- PDF page 6 -->

<. What is the relationship between Neath informatics ane Neaith Cala science -
a. Health informatics is a subset of health data science
b. Health data science is a subset of health informatics
c. Health informatics intersects with health data science
d. Health informatics is separate from health data science
3. The following is not an example of data capture in health data life cycle:
a. Patient encounter with clinician
b. Remote monitoring of data of a patient
c. Wearable devices
d. Billing data

4. Healthcare standards and classification systems are not important for:
a. Healthcare data exchange
b. Reimbursement
c. Electronic health record
d. Machine learning

Forces That Shape the Health Informatics
Field

The HI field continually changes with the development of newer and more advanced
technology and applications. Many underlying forces are propelling HI to the forefront of
the health care industry in this century. It is useful to understand the forces that move the
HI field to see how and why changes take place. The forces that move the field can be
classified into three main categories: methods of data generation, increasing volume of
data, and methods of dealing with data accumulation.

New Methods of Data Generation: Digitization of Healthcare

In the healthcare industry, the American Recovery and Reinvestment Act of 2009 (ARRA
2009) was an important milestone that shaped the HI field. This legislation offered
monetary incentives to healthcare providers qualified as meaningful users of certified
EHR systems. This incentive continues to motivate organizations to implement EHR
systems (Washington et al. 2017). To qualify as a meaningful user, the provider must
utilize a system that provides automated information that is retrievable in a timely manner
by various users in different places, and that ensures patient confidentiality. At the same
time, healthcare consumers are more proactive than ever about the quality and cost of
their healthcare and demand information at their fingertips.

New Methods in Data Generation: New Data Captures

The digitization of health data goes beyond EHR systems. The advent of wearable
devices connected to smartphones allows health data to be captured continuously,
generating health data points with every heartbeat. The health data can include
physiological data as well as behavioral data. Problems such as depression and anxiety
can be assessed or reported right when individuals are experiencing them, rather than
waiting for a meeting with a clinician later.

Ever Increasing Volume of Data
The digitization of the healthcare process as well as the expansion of data captures
resulted in a huge volume of data. The volume of data in the healthcare industry is

projected to grow faster than that in other sectors. The compound annual growth rate of
data for healthcare will reach 36 percent in 2025, which is faster than that of financial

<!-- PDF page 7 -->

services, Manulacturing. ale media ane entertainment (nent <Vio). ime role OF fil will
become more important, as the healthcare industry generates approximately 30 percent of
the world’s data volume today. This growth is fueled by wearable medical devices and by
the digitization of health records, including medical imaging data. The convergence of
wearable consumer devices and medical technology has created potential future growth.

New Methods of Analyzing Data

With the amount of data being generated and the continuously increasing complexity of
the data, it is impossible to analyze the data without the help of new methods and new
technologies. The invention of new methods, such as deep learning. and new
technologies, such as big data management and analytics, makes it possible to take
advantage of the large and complex data set and turn it into information and knowledge
that can be used for decision-making.

Challenges Unique to Health Data

Informatics is a general field that is used in many industries, but one might wonder why
health and healthcare needs HI whereas other fields do not have their own specialized
field of informatics. It is because health data are unique compared to data in other
industries. The challenge with health data is not only its volume, but also its complexity.
Unlike the data of any other industry, health data are unique for a number of reasons
(LeSueur 2017).

¢ The contents and types of health data available make it complex, and it will only get
more complex as more types become available. The contents of health data can range
from demographic and financial to radiological imaging data. It consists of different
data types: numbers, images, videos, and text. The data will get more complex in the
future as it will include data from wearable sensors to genomic data.

¢ The data are a mix of both structured and unstructured. Structured data are data
organized into specific fields with each field having a defined purpose. Demographic
data and financial information are examples of structured data. Unstructured data do
not have any predefined data models. Examples of unstructured data include
physicians’ notes. images. videos. transcripts and recordings, emails, and portal
chats. The unique nature of health data is that unstructured data can make up more
than 80 percent of data within a healthcare organization. Unstructured data are more
difficult to manage and to analyze.

¢ The nature of health data means a semantic gap exists. The word “semantic” here is
used to refer to as the meaning of the term or data item. The problem, then, is that the
difference between data and information (meaning) in health data is large.

¢ Much of the data are in multiple places. As illustrated in the data life cycle figure,
health data can be generated in various places during clinical encounters and the data
are stored in multiple places. Consider that an individual might change healthcare
providers or be treated in different hospitals. Even in the same healthcare
organization, a patient might visit a primary care that uses an EHR system to record
data, while the images are stored in a radiology information system.

Check Your Understanding 1.2

1. Which one is not among the forces that shape health informatics?
a. New methods of data captures

<!-- PDF page 8 -->

Oo. New renmoursement metod
c. New methods of analyzing data
d. Digitization of healthcare

2. Large volume of data can be an opportunity. Which one of the statements below is
not a reason why it can be an opportunity.

a. New methods of analyzing data such as deep learning can turn large amounts of
data into knowledge

b. Managing the ever-increasing volume of data can be challenging

c. Information from a large volume of data can make decision-making more
accurate

d. Large volume of data can potentially provide information that would otherwise
not be available

3. Why are health data more complex than data from other industries? Which one of
these statements is not the reason?
a. Health data may contain clinical, demographic, and financial data
b. Health data can be a combination of images, text, and videos
c. Health data are not as complex as data from the financial industry
d. Health data can contain structured and unstructured data
4. Health data are usually stored in multiple places. Which one of these scenarios more
likely contributes to the situation?
a. Patient can go to different specialists
b. Patient can go to different hospitals
c. Patient does not have health insurance
d. Patient can be prescribed by primary care to get images from radiology

From Data to Knowledge

Transformation of information is central to health informatics. In figure 1.1, the right side
of the HI cycle is a process that transforms data to knowledge. It is therefore important to
bring up the context of information hierarchy, commonly known as the DIKW pyramid,
which describes the relationship between data, information, knowledge, and wisdom first
introduced by Ackoff (1989). Figure 1.3 illustrates the DIKW pyramid and how data are
transformed into knowledge and wisdom. Through a process of filtration, aggregation,
reduction, and transformation, data, which are in plentiful supply. move upward to
become information, knowledge, and eventually wisdom (Sardar 2020). For practical
purposes, we usually focus on the transformation of data into knowledge that can then be
used to make a decision with regard to healthcare processes or new interventions. The
ability to use actionable knowledge for data-driven decisions is called wisdom. There is
also a perspective that refers to actionable knowledge as intelligence instead of wisdom.

<!-- PDF page 9 -->

Jom
povoN

INFORMATION
DATA

Figure 1.3. DIKW pyramid
> Expand/collapse Extended Description

Data Science and DIKW Pyramid:

Relationship between Data

Table 1.1 provides a description and defining features of each step in the DIKW pyramid.
Data are raw facts taken from observation. They are discrete, unorganized, raw, and
objective facts. In healthcare, data are any raw facts that are recorded in any transaction.
An example of a raw fact is a baby’s birth weight. By themselves. data are essentially
useless because they are isolated facts that do not mean much. Data can be transformed
into information by providing context. An example of context with baby’s birth weight is
related data such as mother’s age, race, residence. and the term of the birth. This context
transforms data into information. In other words, information is what the data tell us: who
the baby is, where the baby was bom, and so on. Data become useful and relevant
information when we begin to organize and give it structure. Information adds context to
a representation and tells the recipient something that was not known before.

When information is processed or framed by previous experiences and by connecting it
with other related information over time, then it is transformed into knowledge. When we
evaluate organized information and analyze the relationship between a baby’s birth
weight and term of labor, we might find that low birth weight is associated with preterm
labor, the race of the mother, or the mother’s socioeconomic background. Knowledge
becomes wisdom when it becomes integrated into practice, thus allowing the knowledge
to be applied in different situations in a measurable way to make intelligent data-driven
decisions on a consistent basis. An example of wisdom related to the preceding scenario
on birth weight data would be a public health intervention that targets mothers from
socioeconomic backgrounds that are associated with low birth weight.

Table 1.1. Examples and defining features of elements in the DIKW pyramid
Level Descriptions Defining Feature Example

<!-- PDF page 10 -->

Wisdom

Ability to apply
knowledge to solve

problems

Intelligent, data-driven
decisions

Public health programs
targeting mothers from certain
socioeconomic backgrounds

Knowledge | Group of interrelated Connections and Low birth weight babies are

pieces of information patterns associated with mother's
socioeconomic status

Information | Data combined with Interpretations: Baby's birth weight and
context to produce contextualized, mother’s age, race, and
meaning organized, and residence

structured
Data Collection of raw facts | Observations: discrete, | Baby's birth weight

unorganized raw
objective facts

Skills Required for Health Informatics and

Health Data Science Professionals

The HI profession has experienced significant change in the past decade due to the
growth in big data and the emergence of the data science field. This growth has brought
with it an increased focus on health data science within the HI field. As a result, the skills
that are necessary to master in the HI field are a combination of the traditional HI skills
and the new and growing types of skills required to work in the field of health data
science.

Figure 1.1 at the beginning of this chapter illustrates the relationship between HI as a
broader field where health data science is part of it. On the left side of the HI cycle are the
more traditional areas of HI. The core skills that are needed for implementation and
evaluation of a health information system include health information system
implementation, project management, organizational theory, human-computer interaction,
usability studies, and health IT infrastructure. The core skills of HI are drawn from the
three fields that make up an interdisciplinary field of HI: information sciences. health
sciences, and management sciences. Table 1.2 presents some of the core skills of HI. The
skills listed are not exhaustive: they are meant to act as examples of HI core skills.

In figure 1.1 on the right side of the HI cycle is the growing area of health data science.
As discussed earlier in the section “Forces That Shape the Health Informatics Field.”
digitization of healthcare and new ways of capturing health data have resulted in a
massive volume of data. Health data science can be defined as the field that is concerned
with learning from health data to develop health interventions or to improve healthcare
processes. Advances in information technology. computation, and machine learning make
it possible to access, integrate, and analyze massive amounts of data to transform them
into knowledge and use them for data-driven decision-making. The field of HI is
increasingly becoming a health data science.

Table 1.2. |nterdisciplinary skills in health informatics
Health Sciences Information Management Intersections
Sciences Sciences

Healthcare systems (U.S. | Security and privacy | Project Digital health

or a country healthcare of health information | management interventions
system)

Healthcare standards and | Database design and | Quality Legal and ethical
classification systems management improvements issues in health IT

<!-- PDF page 11 -->

Health vocabulary and Human-computer Financial Health data
terminology interactions management governance

Table 1.3. Data acumen areas
Data Acumen Areas HI Field
Foundations: statistics and computing Information sciences and statistics

Data management: database design and retrieval | Information sciences

Data wrangling Information sciences and health sciences
Analytical modeling and machine learning Information sciences

Healthcare workflow and reproducibility Health sciences and management sciences
Communications, data visualization Interdisciplinary

Data governance and ethical considerations Interdisciplinary

Data literacy is a critical skill in many healthcare areas and is a required skill in health
informatics. In health data science, the traditional term data literacy has evolved to refer
not just to data management skills but also to data acumen, the ability to make good
judgments about the use of data to support evidence-based decisions (Keller et al. 2020).
The availability of open-source data science tools and libraries has made data science
accessible to professionals outside computer science, which also has expanded the need
for data acumen beyond data management. Table 1.3 lists data science skills and health
data acumen that are gathered from various sources, including the seminal report from the
National Academy of Sciences. Engineering, and Medicine on undergraduate data science
education (NASEM 2018).

Check Your Understanding 1.3

1. Which one of these statements is incorrect?
a. Information is data plus context that gives meaning
b. Knowledge is interrelated pieces of information that form patterns
c. Data have no meaning
d. Information is larger than data

2. The DIKW pyramid is important because:
a. It illustrates the relationship between data, information, and knowledge
b. The pyramid reflects the degree of importance and volume
c. Wisdom is the most important
d. It helps understand the transformation of data to knowledge and wisdom
3. What are the three areas of skills of health informatics?
a. Health sciences
b. Information sciences
c. Management sciences
d. Public health
4. Which one of these is not one of the data acumen areas?
a. Data management
b. Analytical modeling and machine learning
c. Advanced mathematics
d. Communications and data visualizations

<!-- PDF page 12 -->

Chapter 1 Review Exercises

Review the following concepts:
1. Relationships between health informatics and health data science
2. How volume of data and new analytical methods can transform health informatics
3. The semantic gap that makes health data challenging
4. The DIKW pyramid in health data
5. The new skills of data acumen

—=3—___—

Ackoff, R. L. 1989. From data to wisdom. Journal of Applied Systems Analysis
16(1):3-9.

American Recovery and Reinvestment Act of 2009. Public Law 111-115.

Fridsma, D. B. 2018. Data sciences and informatics: What's in a name? Journal of the
American Medical Informatics Association 25(1):109.

Keller, S$. A. S. S. Shipp, A. D. Schroeder, and G. Korkmaz. 2020. Doing data science:
A framework and case study. Harvard Data Science Review 2(1).

Kent, J. 2018. Big data to see explosive growth, challenging healthcare organizations.
Health IT Analytics. https://healthitanalytics.com/news/big-data-to-see-explosive-gr
owth-challenging-healthcare-organizations.

LeSueur, D. 2017. Reasons healthcare data is unique and difficult to measure. Health
Catalyst. https://www._healthcatalyst.com/wp-content/uploads/2021/05/5-Reasons-He
althcare-Data-Is-Unique-and-Difficult-to-Measure.pdf.

National Academies of Sciences, Engineering, and Medicine. 2018. Envisioning the
Data Science Discipline: The Undergraduate Perspective: Interim Report.
Washington, DC: National Academies Press.

Ohno-Machado, L. 2013. Data science and informatics: When it comes to biomedical
data, is there a real distinction? Journal of the American Medical Informatics
Association 20(6):1009.

Payne, P.R. O., E. V. Bernstam, and J. B. Starren. 2018. Biomedical informatics meets
data science: Current state and future directions for interaction. JAMIA Open
1(2):136-141. doi:10.1093/jamiaopen/ooy032.

Sardar, Z. 2020. The smog of ignorance: Knowledge and wisdom in postnormal times.
Futures 120:102554.

Washington, V.. K. DeSalvo. F. Mostashari, and D. Blumenthal. 2017. The HITECH era
and the path forward. New England Journal of Medicine 377:904-906.
