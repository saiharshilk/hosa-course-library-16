# Chapter 8: Introduction to Data Science

Source: https://archive.org/details/introduction-to-health-informatics-third-edition-ahima/page/n233/mode/2up

PDF pages: 173–200 (28). Text recovered by OCR (tesseract) because the PDF's own text layer is scrambled; expect recognition errors.

<!-- PDF page 173 -->

Chapter

Introduction to Data Science
By Leming Zhou, PhD

Learning Objectives

e Describe the types of data, as well as the relationship between data and
information

e Compare and contrast the methods of data collection

¢ Demonstrate the use of data quality practices

¢ Design appropriate data presentations

¢ Distinguish between unstructured data and structured data

e Articulate big data utilization in healthcare

<3

All of Us Research Program
Big data

Categorical data
Continuous data

Crosstabs

Data

Data cleaning

Data science

Dependent variable
Descriptive statistics
Frequency

Imputation

Independent variable
Interval data

Natural language processing (NLP)

<!-- PDF page 174 -->

NONI al Gate
Ordinal data
Primary data use
Qualitative data
Quantitative data
Ratio data

Raw data
Regression
Secondary data use
Statistical modeling
Structured data
Unstructured data

Data and information are the resources that fuel the healthcare industry. Getting the night
data or information to the right person at the right time is essential for the delivery of
high-quality care as well as the financial well-being of healthcare provider organizations.
Data can be entered into electronic health records (EHRs) to be used for clinical care,
disease management, or disease prevention. They are also found in large data sets or data
warehouses where clinicians, researchers, payers, and others access the data for a variety
of purposes.

Data science is an interdisciplinary field. The focus of data science is on extracting
information from data sets and applying the information for decision-making. To achieve
these goals. skills from computer science, information science. statistics, mathematics.
social science, and domain knowledge about the specific data sets are incorporated in
these data to information and then to insight and decision process. The obtained solution
is data-driven and evidence-based.

To use data science in healthcare, it is imperative that health informatics (HI)
professionals understand the basics of data, issues involved with data collection, and the
analysis and presentation of data.

The Basics of Data

Data are the “dates, numbers. images. symbols, letters, and words that represent basic
facts and observations about people, processes, measurements, and conditions” (AHIMA
2017). Examples of data can include the entire set of entries for a single patient in the
EHR or data sets such as the National Center for Health Statistics (NCHS), National
Hospital Discharge Data Set (NHDDS), and the claims data of the Centers for Medicare
and Medicaid Services (CMS). These data sets store the facts and observations about
patients and the general population, which are invaluable for further analysis.

Data Related to Information

Although data are important, it is often difficult to utilize them effectively even for a
single patient unless they are processed into information. So, how does the HI
professional need from individual data elements to information that can be used
effectively and efficiently? Foremost is an understanding of the original purpose for
which the data are used or collected. For example. data that are collected for clinical
purposes may be very different from data that are collected for rembursement. Clinical
data are often very detailed. for instance, vital signs can be collected every 15 minutes in

<!-- PDF page 175 -->

ihe intensive Care unit UU), whe the reimoursement Gata for the same patient Will Only
include the more general diagnostic code.

It is important to consider whether there are mandated or generally accepted data
standards for the data. Data standards may be related to the data set, such as the data
elements specified for the Uniform Hospital Discharge Data Set. or the allowable data
values, such as a selection list being provided for the address data element of State.
Standards such as the allowable data elements within a data set, the definitions of the
different data elements. or the allowable data values, which constrain the data that can be
entered into a field, ensure that the data are as accurate as possible. Another data standard
is the Value Set Authority Center (VSAC) from the National Library of Medicine (NLM).
in collaboration with the Office of the National Coordinator for Health Information
Technology (ONC) and the CMS. The VSAC provides data on the 2014 Clinical Quality
Measures (NLM 2022).

An additional consideration is the data collection method that was used. There are
many different methods of data collection, such as keyboard input, voice recognition, and
automated methods, where data are transferred directly from digital thermometers, scales,
blood pressure cuffs, and so on. The quality of these data items can vary widely.

The quality of the data must be assessed. It is difficult to produce good-quality
information when the data are of poor quality to start. It is also vital to understand the
analysis that the data are intended to undergo or the analysis that was used to develop or
produce the information.

Finally, it is important to present the data so that they can be easily understood. Two
commonly used forms are tabular and graphical presentations. It is generally easier to
detect the change of values in one variable over time using the graphical representation.
Figure 8.1 presents these issues in the form of questions HI professionals can pose while
they are working with data.

These and other concerns are important to address to ensure the data and information
used in healthcare can be relied on for all of the varied purposes required. This chapter
examines these different aspects of data that are important to the production of
information.

Data Format

Data collected for an EHR starts the data format life cycle as raw data. Raw data are
unformatted combinations of numbers, pictures, audios, videos, text, symbols, and words.
Data on patient names, diagnoses, admission, and healthcare payer typed into an Excel
workbook would be considered raw data. Data that the user entered into a web page for
electronic transmission to the EHR database is another example of raw data.

Figure 8.1. Understanding data and information

Questions to Ask about the Data or Information
1. For which purpose or use was the data originally collected?
2. Are there any data standards related to the data?
3. How was the data collected?
4. What is the quality of the data?
5. How will the data be analyzed to produce information?
6. How can the data or information be presented so that it is meaningful
to users?

<!-- PDF page 176 -->

4am exampie Of raw Gala would be a4 comma Ceimitec text string representing a
patient's first name. last name, middle initial, insurance, and date of admission. For
example. comma delimited text for these fields might be: “Green, Sue, A.. Blue Cross,
02/12/15”. These data can be parsed and stored to a database.

Once all the data have been added to the database. it is common to run various reports
to assess the number of admissions, diagnoses, payers, length of stay, and charges. The
outputs of these reports provide useful information to healthcare managers, planners.
coders, and researchers. Data that are included in these reports have been processed for
meaningful use and are now in the form of information available for decision-making.

Primary and Secondary Uses of Healthcare Data
There are two main ways to use healthcare data. The most common one is the primary

data use for treatment or care of patients. The data are compiled as the care is being
provided, such as in an outpatient visit to a physician or physical therapist or during an
inpatient stay in a hospital. These data include the information that is compiled for
assessment (report of physical exam. lab and x-ray results. vital signs) or treatment
(physician orders, documentation of operative procedures, medication records). This is
the clinical information that is used for care at the time provided and for subsequent
medical care of patients. The other use is the secondary data use. Secondary use of
health data is the “non-direct care use of personal health information (PHI)” (Safran et al.
2007). One example is performing research studies on the data to determine the risk
factors for 30-day readmission after hospital discharge.

Public health reporting, rembursement, and quality improvement are typical purposes
for collecting healthcare data. The information extracted from these data can be very
useful for healthcare providers, patients, and the general population. For example, one
can find trends in cases of infectious diseases such as COVID-19 and monkeypox. and
determine the best potential solutions to improve healthcare quality.

There are many other purposes for collecting healthcare data that are less known to the
general public, such as provider certification or accreditation, disease management,
determining best practices or clinical guidelines, detecting financial fraud, monitoring
patient compliance, and identifying candidates using EHR data for clinical trials. In fact.
“Collect once, use many” is a common phrase used to describe healthcare data that are
collected for patient care purposes and then used to fulfill a myriad of additional
requirements. Organizations describe “big data” to convey the message that the
widespread implementation of health information technology (HIT) has resulted in
extraordinarily large and detailed databases being made available for secondary data use.

Big Data

Big data are defined as “high-volume, high-velocity and high-variety information assets
that demand cost-effective, innovative forms of information processing for enhanced
insight and decision making” (Gartner 2013).

The first differentiator for big data is the sheer size, or volume, of the databases. Large
hospital systems are accumulating terabytes of data every year. Likewise. the CMS
databases from 1965 to present would qualify as big data.

The second issue is the speed, or velocity, with which the data need to, and do, move
around the system. This pace will continue to accelerate as health information exchange
organizations (HIOs) become more prevalent and are more widely used.

The third characteristic of big data is the variety of the data. The industry is beginning
to seek ways to combine individually identifiable patient record information with
genomic data, staffing data, wearable sensor data, mobile app data, or other types of data,
which adds to the data’s complexity. In particular, it might be difficult to find tools that
can handle such a wide variety of data. Big data are and will continue to be a focus for HI

<!-- PDF page 177 -->

protfessionais because Miley need tO Gevelop New Mmewlocs ane tools tO extract information
from these massive data sets.

Two other characteristics of big data are not discussed as often as three mentioned
ones. The fourth characteristic is veracity; that is, the data are very messy. The possible
reason could be the poor quality of some data items or missing data. However. because
there is a huge volume of data, some missing data and some data of poor quality might
not be important issues in certain cases.

The fifth characteristic of big data is value; that is, one should be able to extract
information and knowledge from big data. Otherwise, a huge data set will not mean
anything to users.

Data Collection

Data can be collected via keyboard input, handwriting, speech recognition, or direct feed
from medical devices. wearable sensors, and mobile health apps. Data collection should
be carefully planned, keeping in mind the expected uses of the data and the needs and
workflow of the users. Generally, data can be classified as either structured or
unstructured. Figure 8.2 outlines questions that should be answered by organizations
planning their EHR data collection efforts. Ultimately, the choices are usually between
structured data, unstructured data, or a carefully considered combination of these two.

Structured Data

The structured entry of healthcare data involves the use of templates and on-screen forms
with the possible entry fields with the potential entries in those fields controlled, defined,
and limited (for instance, date selection on a provided calendar or a drop-down list).
Structured data can have many benefits including completeness, quality (Johnson et al.
2008). and accessibility of the data for a variety of purposes (van Mulligen et al. 1998).
Structured data are appropriate and highly recommended for data entry when the options
are limited or are required to conform to a specific standard. For example, the collection
of race and ethnicity data are specified by the US government (US Census Bureau 2020).
Although this could be a free-text field, the need to report data in conformance with the
government standard has led most HI professionals to limit the entries in the race and
ethnicity fields. Structured data are often also highly desired for uses such as statistical
analysis, clinical decision support, and quality measure reporting. For example, the
Intemational Classification of Disease (ICD) system was originally developed by the
World Health Organization (WHO) for mortality reporting, or reporting the cause of
death on death certificates (CDC 2022). The mortality data stored in the National Vital
Statistics System (NVSS) can be used to present the characteristics of those who died in
the United States, determine life expectancy, and compare mortality trends with other
countries, which can help decision makers to make corresponding policies and realize
improvements in this area.

<!-- PDF page 178 -->

Eigure c.2. Vala CONCCUOr COMSIGealOns

e Why is the organization entering these data? Is it for patient care? To
secure payment? To comply with a regulation?

« What data need to be entered? Is there a standard for the data?

e Who will enter the data? Will it be clinicians, nurses, ancillary staff,
clerks, or a combination?

« What will be the most efficient method of data entry for each type of
user?

e Under what circumstances will users enter data? Will they be rushed, or
will they have adequate time? What will be the setting (admissions,
emergency room, intensive care, or the patient's home)?

« What use does the organization expect to make of the data? Will they be
used for patient care, reimbursement, quality improvement, or research?

Source: Fenton (2006)

Structured data are not without their negative aspects. Some studies have suggested
that structured data entry can slow down users. decreasing their productivity (Ash et al.
2007: Rosenbloom et al. 2011). In addition, structured data entry tools can be incomplete
for user needs as well as inflexible when new or unexpected demands arise (Rosenbloom
et al. 2011).

Therefore, it is important to continue to allow and even encourage the use of
unstructured data in healthcare. Unstructured data provide details. HI professionals must
develop methods and processes to convert unstructured data to structured data for
secondary use purposes. Table 8.1 provides some specific examples of structured and
unstructured data.

Unstructured Data

Unstructured data does not mean that there is no organization to the data, just that the
data are not structured with specific data elements, allowable values, specific sizes of the
data, and so on. Unstructured data might be organized into data fields or text boxes such
as the history of illness and a progress note for the physician’s hospital visit. However,
this organization only conveys very general meaning and is usually only relevant
regarding the type of documentation one can expect to find. Inferring meaning from
native, unstructured data is difficult. Unstructured data require more complex processing
before use as secondary data, but they provide a rich store of patient information.
Unstructured data are often preferred because they enable providers to document details
and nuances that are usually not available with structured data. For instance, it is very
hard to use structured data to capture all types of patient symptoms and a doctor's
impression after a physical examination, but these data can be easily captured with
unstructured clinical notes. In healthcare documentation, unstructured data include most
provider notes during a course of care, the history of an illness, the description of a
procedure, or any situation where the number of different permutations is almost infinite.
After all, each patient is unique and doctors need the flexibility to document that
uniqueness.

Table 8.1 . Examples of structured and unstructured data

<!-- PDF page 179 -->

Structured data Unstructured data
Data entered into templates Progress notes
Coded data (for example, |CD, CPT, Video and audio files
SNOMED) Scanned documents
Bar codes CT, x-ray, and MRI images

Unstructured data can be further classified by whether or not they are textual or
nontextual. Textual unstructured data are based on text such as e-mails and other free-
form entries or documents. Nontextual data can be digitized images, audios, and videos.
Picture archiving and communications systems (PACS) store digitized medical images.
such as ultrasound or radiology images, and electronically transfer the medical image
data in a Digital Image and Communications in Medicine (DICOM) format.

One challenge with unstructured data usage is the ongoing and increasing need to use
the data in ways that require them to be structured. If the data are textual, the solution is
natural language processing (NLP), which is a branch of artificial intelligence that uses
computer algorithms and statistical probabilities to convert human free text into
structured data formats. If the data are images. audio, or video files, the current approach
is deep learning, which is one type of machine learning approach. Deep learning is
particularly effective in identifying patterns, determining differences, and recognizing
objects in those nontextual files.

Whether an organization chooses structured or unstructured data entry depends on the
purpose of the data entry and the eventual uses of the data. Data entry acceptable for
administrative purposes might not be adequate for clinical processes. Organizations must
carefully investigate data entry when planning data collection. Ultimately, each
organization will need to make its own carefully considered decision when selecting data
entry methods for its own data collection (Fenton 2006).

Metadata

To use data and information appropriately, it is important to understand metadata.
Metadata are

descriptive data that characterize other data to create a clearer understanding of
their meaning and to achieve greater reliability and quality of information.
Metadata consist of both indexing terms and attributes. They are data about data:
for example, creation date, date sent, date received, last access date, last
modification date. (AHIMA 2017)

Metadata are essential for a full understanding of the underlying data. For example,
without metadata such as the creation or modification date, it might be impossible to
determine which version of ICD-10-CM was used for coding a record. This is essential to
ensure the code is interpreted correctly. Metadata can help explain the data or information
by defining the data element or specifying the length of the field or providing the values
that are allowed to be entered in the field. Metadata can change over time. For example, a
healthcare organization might have specified metadata related to its EHR data; however,
if the EHR data are transmitted, a new metadata field could be added to indicate the
healthcare organization as the source of the data. Metadata are one of those hidden,
necessary tools for the effective use of data and information.

<!-- PDF page 180 -->

Check Your Understanding 8.1

1. Primary data use is required for which of the following?
a. Direct patient care
b. Public health reporting
c. Provider certification or accreditation
d. Monitoring patient compliance
2. Which type of data provide details?
a. Natural language processing
b. Unstructured data
c. Primary use data
d. Secondary data
3. Which of the following would be considered metadata?
a. ICD-10-CM codes
b. Source of the data
c. Trend analysis
d. Data of admission
4. Which is not an example of the secondary use(s) of data?
a. For accreditation purposes
b. Determining best practices
c. Quality improvement activities
d. Review by a consulting physician
Indicate whether each of the following is true or false.
5. Unstructured data are generally more difficult to use than structured data.
6. Physician progress notes would be considered structural data.
7. Data without metadata are just as easy to understand as data with metadata.
Indicate which type of data entry (s = structured: u = unstructured) applies to the pros and
cons.

Pros

1.___ The data will have detail and nuance.

2.____ The data are easily used for analysis and reporting.

3.____ It is easy to determine if these data are complete.

4.____ These data usually reflect more of the clinician’s thought processes.
Cons

5.____ It usually takes more time to enter data using this method.

6.___ It is more difficult to use these data for reporting or clinical decision support

algorithms.
7.____ This type of data entry tends to be very inflexible.
8.___It is difficult to determine the completeness of these data.

Qualitative and Quantitative Data

The selection of the correct measurement scale to measure data is very important because
it determines the type of statistical tests that can be conducted. The four scales of
measurement in common use are nominal, ordinal, interval, and ratio. These four
measurement scales represent two types of data, qualitative and quantitative, or
categorical and continuous. Qualitative or categorical data. which include nominal and
ordinal scale data, represent mutually exclusive categories or labels, such as race, sex,

<!-- PDF page 181 -->

euliicity, Country, state, ane so On. Wuantitative Or CONMMUOUS Gata SUCH as ifiterval OF
ratio scale data have equal intervals between the data points. Measurements of
continuous data can contain fractions and decimals in the data.

Nominal Data

Nominal data are a type of qualitative data where the categories are simply names.
Demographic data that are collected on a survey using check boxes are often nominal
data: for example, marital status with choices such as married, single. divorced, and such.
Other nominal data frequently collected are age group. race or ethnicity, type of insurance
payer, and job category. Data collected for two patients on a nominal scale can be
determined to be different, but the data analyst cannot add or subtract the data to compute
the amount of difference because nominal data are not numerical. For that reason, the
summary of nominal data is typically reported using percentages or frequency counts.

Ordinal Data

Ordinal data, also called ranked data, are qualitative data where the names or labels have
an order to them with meaning attached. A Likert rating scale on which respondents
select, for example, strongly agree (1). agree (2). neither agree or disagree (3), disagree
(4), and strongly disagree (5), is an example of ordinal data. Likert scales are used for
staging cancer, which is often represented as Stage I, Stage II. Stage III, or Stage IV.
These are mutually exclusive categories; however, there is an order to the labels, with
Stage IV cancer being more advanced than Stage I cancer. Data represented in an ordinal
scale can be identified as different and a direction can be associated with that difference
(higher or lower on the scale). Percentages and frequency counts can also be used to
summarize ordinal data.

Interval Data

Interval data are continuous numerical data that have equal intervals of ordered
categories. These data are called continuous because there is an infinite number of
possible data measurement values. Because the intervals between the data measurements
are equal, these measurements can be compared to determine meaningful differences.
Temperature in degrees Fahrenheit is an example of interval data. Note the interval data
have an arbitrary zero value, which does not indicate an absence of that value. For
instance, 0 degree in Fahrenheit does not mean there is no temperature. This type of data
can be compared to quantify the differences in two interval measurements.

Ratio Data

Ratio data are a type of continuous numerical data. In addition to the equal intervals
between data points that are found in interval data, ratio data have a true zero (0) point.
An example of ratio data in healthcare would be weight. No human can weigh less than 0
pounds or ounces so this data element would be ratio. Data on age, length of stay, and
charges are measured on a ratio data measurement scale.

Check Your Understanding 8.2

Match the terms with the appropriate descriptions.
a. Nominal
b. Ordinal
c. Ratio

<!-- PDF page 182 -->

G. interval 3

1. These data do not have a true zero and the distance between the data points is
consistent.

2. These data separate records into mutually exclusive categories in a meaningful
order.

3.______- These data have a true zero and the distance between the data points is
consistent.

4.___ These data separate records into mutually exclusive, named, categories with
no order.

Answer the following questions.

5. Which data would be found in a Likert scale on a survey?
a. Ordinal
b. Interval
c. Nominal
d. Ratio

6. Temperature in degrees Fahrenheit is an example of this data type.
a. Nominal
b. Ordinal
c. Interval
d. Ratio

7. This type of data typically has many measurements.
a. Ordinal
b. Continuous

c. Discrete
d. Nominal

Preparation for Data Analysis

Preprocessing

The increasing computerization of the healthcare industry has left many organizations
awash in data. Effective data analysis plans. techniques. and processes are needed to tum
the data into usable information. That typically starts with data preprocessing, which is a
procedure used to manipulate and cleaning raw data so that they are ready for further
analysis, such as descriptive statistics. Typical data preprocessing steps include
identifying and removing errors in the data, handling missing data, and organizing data
according to a chosen standard.

Understanding the Data

The first and most essential step to analyzing any data is acquiring a thorough
understanding of the data to be analyzed. This is best done by studying the data
dictionary, if available. The data dictionary is vital to understanding the data set.

The data dictionary might include information related to the originating source system,
data owner, data entry date. and data termination date (AHIMA 2017). In addition. the
data dictionary should include information regarding special processing uses in the
production of the data set. It is common for some data records to have missing values.

One part of understanding the data that can easily be overlooked is obtaining an
understanding of the data collection methods. Laboratory data that are loaded directly
into a laboratory information system and then transferred to an EHR automatically are

<!-- PDF page 183 -->

iikely tO De OF Oetler quality Man Gata that were entered manually. Facil time the Calta are
handled or touched by a human the opportunity for or likelihood of error increases.
However, this understanding of data collection can also be subtler. Consider many claims
databases that are used for research, quality measure development, and so on. Although
these are often the most easily accessed, they might not always be the best. In ICD-10.
the external cause codes (E-codes) were replaced by V. W. X, and Y codes that can be
used for the entire treatment (Endicott 2014). Other hospitals code only cover the
principal diagnosis and the secondary diagnoses, which will affect retmbursement. Often
these different methods of data collection are made for very pragmatic reasons such as
coder workforce shortages. However, a failure to understand these differences when using
large data sets from multiple organizations could result in false conclusions being drawn
regarding the causes of injuries or the presence or absence of certain health factors.

Cleaning the Data

Many data analysis projects begin with cleaning the data. Data cleaning involves
examining the data thoroughly to detect wrong or inconsistent data. This is a necessary
task even if the data are drawn from a data set that is managed with a data quality
program. When data are subset or transferred between data applications, the opportunity
exists for the introduction of errors.

The first step in data cleaning is to load and label the data. This process could be
largely automated or data analysts might have to perform it themselves. Either way, the
data analysts need to validate the data elements in the data set against the data dictionary.

Once the data are loaded and labeled. each data element needs to be examined.
Descriptive statistics, also known as summary statistics, such as frequencies, mean,
median, range, and standard deviation, should be run for all continuous data elements.
Table 8.2 is an example of descriptive statistical output for the continuous data element of
age. On initial examination, the output seems fine, with a reasonable mean and median.
However, further examination of the output reveals a range of 268. Without looking at the
minimum and maximum, the data analyst can tell that errors exist for this data element
because 268 is not a valid entry for age when the unit is years. Most likely at least one
incorrect, large entry was made for age. In this instance the minimum is 23.3, which is
entirely reasonable. but the maximum is 291.3, which is not reasonable.

Correcting the continuous data element error first necessitates identifying the record(s)
with the error. If available, it is always preferable to return to the source data to determine
the correct value. If the source data are not available, the correct value may be imputed,
or the incorrect record might have to be eliminated from the analysis.

Table 8.2. Descriptive statistics for a continuous variable
Age

Mean 60.834375
Standard Error 3.851114233
Median 66.4

Mode NIA
Standard Deviation 21.78519191
Sample Variance 474.5945867
Kurtosis -1.25981969
Skewness —0.38286422
Range 268

<!-- PDF page 184 -->

Minimum 23.3
Maximum 291.3
Sum 2146.7
Count 32

Categorical data require a different method of examination for data cleaning purposes.
Frequencies should be run on all categorical data elements. Table 8.3 is an example of a
frequency for a categorical data element. A frequency is the number of times that a
particular observation or value occurs in a data set. This type of output should prompt the
data analyst to examine the data dictionary for the allowable values for this data element
because “99” is not a typical discharge disposition. Either the label for a valid entry was
not captured correctly or there are a significant number of records (50 out of 300) with an
invalid entry.

The relationships between the data elements might also prompt categorical data
cleaning using crosstabs. Crosstabs serve to highlight any errors where there is an
expected or explicit relationship between two data elements. Table 8.4 is an example of a
crosstab analysis for two categorical data elements. Because hysterectomy is a female-
only procedure, the number of entries for male should be 0, although in table 8.4 it is
shown as 5.

The use of crosstabs for data cleaning is more ambiguous than the use of descriptive
statistics or frequencies for single data elements. Often the data cleaning using crosstabs
may not be done until the type of data analysis being attempted is known.

Correction of categorical data errors can be handled in a manner similar to continuous
data errors. First the record with the error must be identified. However, unlike continuous
errors where the only options are imputation or reviewing the source data, the correct
categorical data can sometimes be deduced from other data element entries. For example.
the records with the hysterectomy errors in table 8.4 could be examined to attempt to
determine whether the procedure was incorrect or the gender was incorrect. Other data
that might provide a clue include preventive services such as a prostate exam or
mammogram. The other options such as imputation and reviewing the source data are
also available.

Table 8.3. Frequency exploration of categorical data

Discharge Disposition | Count | Percent | Cumulative Percent
Home 100 33.33%
Nursing Home 50 16.67% | 50.00%
Rehabilitation 50 16.67% | 66.67%
Died 50 16.67% | 83.34%
99 50 16.67% | 100.00%
(rounding)
TOTAL 300 100%

Table 8.4. Crosstab of categorical data
Procedures by gender | Male| Female| Total
Laparoscopy 200 |350 550
Cardiac Catheterization 40 25 65

<!-- PDF page 185 -->

Arthroscopy 350 =| 300 650
Hysterectomy 5 25 30
TOTAL 595 |700 1295

The most sophisticated analysis is useless if the data that went into it are not cleaned
because the statistical calculations will be affected.

imputation

When data are initially collected for a research study, the data set should be examined to
determine if there are any missing data. Missing data values cause the data set to be
incomplete. This must be addressed before statistical testing can be completed. Data
could be missing due to errors such as data collectors not recording all the data in the data
collection tool. Study participants might choose to not answer all the questions in a
survey, which results in missing survey response data for those questions. When using a
wearable sensor to collect data, study participants might take off the device at times.
Another scenario that results in missing data occurs when the data are collected, but later
misplaced or destroyed due to physical destruction or to a system failure that affects the
storage medium (for example. a hard drive failure). Healthcare studies using instruments
to collect data may experience instrument failure, such as the battery of a wearable sensor
running out of power. Natural disasters could cause data loss from physical destruction of
equipment or damage to a lab. Participants in a study might decide to leave the study or
might have changed circumstances, making them unable to complete the study due to
moving, scheduling conflicts, or other personal situations. For a long survey, respondents
might get survey fatigue and start skipping questions, or perhaps they do not understand
the questions.

The first step in addressing missing data is to determine what values are missing. For a
small data set, the data can be examined by inspection (that is, looking at the data) to
determine what is not present. In a larger Microsoft Excel spreadsheet, missing data
would show up as blank cells, which can be located using the built-in Find and Select
feature. For a very large data set, statistical software tools. such as Statistical Package for
the Social Sciences (SPSS). or programming languages such as Python and R, should be
used to locate any missing data, as they have a rich set of tools for this purpose. Graphing
the data can assist in visualizing the data so that the location of missing data can be
identified, and frequency tables will give the number of missing data items.

There are three common approaches to dealing with missing data. First, if question
responses are missing for one participant. researchers might decide not to use any of that
participant's data in the data analysis (Green and Salkind 2016). This creates a problem if
there are a lot of missing data because there will be a loss of data for the study. Thus, data
analysts could decide to include the participant's other responses in the study, in which
case it should be noted in the study that the case was retained but excluded from some of
the study calculations due to missing data for that response item (such as a survey
question was skipped). This approach must be used judiciously because, for example.
many participants might have skipped the same question due to a study design issue such
as poor wording in the question or unclear directions. In this case the missing data are not
randomly distributed and excluding them could skew the data (Cokluk and Kayri 2011).

Second, the missing data could be coded with an identifier such as -9999 to be more
easily located and dealt with during the data analysis. For example, statistical software
can be programmed to exclude this user-defined value from calculation.

Third, depending on the type of analysis. the missing values might be provided using a
process called imputation in which missing data values are replaced with some

<!-- PDF page 186 -->

Caiculatec Valles (WORIUK and Nayli <Vii). imputation metiogs must Oe Gescribed Tully
and imputed values clearly labeled. For numerical data, the mean of all other values for
that data item can be substituted for all the missing values. Other commonly used
replacement values are simple calculated values such as the mean or median of points
near the missing value, and complex predictive values calculated with regression. It
should be noted that replacing too much data could also input bias into the study. All
procedures used to replace missing data must be documented.

Check Your Understanding 8.3

1. A data dictionary consists of
a. The names, definitions, and attributes of data elements
b. Synonyms for specific data variables
c. All possible data elements in the healthcare industry
d. Hints for using data elements
2. Once any records with data errors are identified, the data analyst should
a. Delete the records with the errors
b. Perform imputation to determine the correct values
c. Determine whether the source records are available to validate the data
d. Attempt to correct the data from the other data in the record
Indicate whether the following statements are true or false.
3. The first, most essential step in analyzing any data is acquiring a thorough
understanding of the data to be analyzed.
4. Data cleaning is one of the smallest parts of a data analysis project.
5. Descriptive statistics include the frequencies, mean, and standard deviation.
6. A frequency is the number of times that a particular observation or value occurs in a
data set.

Data Visualization

Healthcare activities generate large amounts of data from EHRs; computer physician
order entry systems: digital radiology storage software: pharmacy, lab, and registration
systems: and numerous other healthcare applications. Healthcare professionals struggle
with finding ways to analyze this mountain of data into meaningful, actionable
information.

Data visualization helps the data analyst to see the general shape of the data, which
facilitates identifying skewed data, finding data outliers, exploring trends, and identifying
possible missing data points. For example, a bar chart displaying customer complaint
categories from highest to lowest is an efficient visualization of the upper 20 percent of
the customers’ complaints, which if resolved will theoretically reduce the number of
complaints by 80 percent (Shaw and Carter 2015). Figure 8.3 displays a chart of
complaint categories for a hypothetical clinic.

In statistical analysis, it is important to determine the distribution of the data before
applying statistical methods to the data, for instance, whether the data are normally
distributed. There are multiple ways to obtain an idea about the data distribution, such as
histogram, density plot, and Q-Q plot. A histogram is an approximate representation of
the distribution of numerical data and it is widely used during the data exploration stage
of the data analysis. Figure 8.4 shows two histograms of body temperature measured over

<!-- PDF page 187 -->

a cefined period OF time. if 1S Ciear tO See Mat DOU Cala sets GO not Nave a normal
distribution, but the distribution of temperature 1 is closer to a normal distribution than
that of temperature 2. A more precise evaluation on data normality should be checked
with statistical tests such as Shapiro-Wilks test, Kolmogorov-Smimov test, skewness, and
kurtosis (Mishra et al. 2019).

Complaint Categories

70 100%
90%
60
80%
50 70%
2 40 omy
$ 50% ¢<
© 30 8
E 40%
20 20 30%
20%
10 8 6 10%
4
2
0. . om om 2
Checkin Lack of Wait time too Exam rooms Takes too long All others
process takes communication long messy to get
too long appointment
Complaint Categories
M@@@l Frequency —— Cumulative Percentage

Figure 8.3. Bar chart of complaint categories for a clinic
> Expand/collapse Extended Description

In some cases, the given data are not numerical or categorical, but free text. We still
have multiple ways to visualize the data to obtain a general idea about them. The first one
is a word cloud diagram. In a word cloud, the importance (for example, the frequency of
a word) of each word is shown with font size, color, and location. Important words are
shown with larger font sizes, darker or brighter colors, and at the center of the diagram.
Figure 8.5 demonstrates a word cloud generated from a list of paragraphs extracted from
a few hundred journal articles. Just from this word cloud one can tell that the theme of
these selected paragraphs is about data security because of the keywords such as data,
secure, and encryption. Other important keywords, such as mobile, apps. server, database,
and patient, can provide further information about the data. In fact, all the selected
articles are journal papers about mobile health apps. and all of them have some
descriptions about the information security technologies used to protect patient data, such
as encryption, secure messaging, and access control. To obtain a more precise and
quantitative sense about the keywords used in the text data, data analysts can also choose
to explicitly calculate the word frequency and draw a bar chart for the top 20 keywords.

<!-- PDF page 188 -->

SUSU Sees we SS pe etues S

Frequency
0 5 10 15 20 25

i T T T T 1

36.6 368 37.0 37.2 37.4 37.6

Temperaturel

Histogram of Temperature 2

15 20

Frequency
10

5

0

t T T 1

36.5 37.0 37.5 38.0
Temperature2

Figure 8.4. Histogram of body temperature measured in a certain period of time
> Expand/collapse Extended Description

Guiding Principles for Charts and Graphs

One of the benefits of a highly computerized world is that it is now relatively easy to
generate charts and graphs for data exploration and analysis results. Charts and graphs
can be very useful for emphasizing important points and conveying information about a
topic. Guiding principles for the creation of charts and graphs include the following.

e Distortion—The representation of numbers or percentages should be proportional to
the quantities represented.

¢ Proportion and scale—Graphs should emphasize the horizontal and be greater in
length than height. A general rule is that the y-axis (height) be three-quarters the z-
axis (length) of the graph.

e Abbreviations—Any abbreviations used in the chart should be spelled out in the
caption for clarity.

<!-- PDF page 189 -->

* Lolor—0i10r should be Used as appropriate to the Use OF te grapn.

e Text—The font and use of capitalization needs to be considered carefully. The use of
all capital letters can sometimes be difficult to read (Marc 2016, 542).

Ideally, spatial representations with graphs will

¢ Support the interpretation of the data

« Allow data trends to be seen at a glance

¢ Present individual data points clearly

e Present differences in data between groups or over time

« Avoid presenting too much data in too small a space (Marc 2016, 542)

It is important to determine the best type of graph or chart for data display. For
example. a pie chart would not be a good choice for displaying data from two or more
variables because a pie chart shows percentages for one variable only, such as
percentages of physicians by specialty for the hospital. Data type is important when
selecting a chart. For example, bar charts are used for nominal data and line charts can be
used for displaying large amounts of data over time.

<!-- PDF page 190 -->

Vative
ai esearen sharing
oatle ransmission
dentifiable fem ole
slovieg transmitted

oan a tion
adgre ea

@ishiitie’®
Hist Se ‘activity
panes jean
Mersonal

~MSONCTYDUON ee”

Biome s

conn uM ATI OM Ueegds=®
wedatahases =

wolitauestl ata nication
anonymously

downloaded,

thorized 7
thentication
Beretcce!
nsure
=>. _

=
Ss
td

central
= i
ss a!

intents

SUOTAGE gum

Figure 8.5. Word cloud generated from selected paragraphs in a few hundred journal
articles

> Expand/collapse Extended Description

Data Visualization Applications

Data visualization can be applied to many fields and purposes. In one study, academic
analytical and text mining software was used by researchers to model document metadata
as part of a medical and healthcare curriculum mapping study (Komenda et al. 2015). Ina
related study, the spatial component of epidemiological data was explored for disease
patterns using the HealthTracks web-based geographic information system software to
graph demographic and healthcare data, such as community immunizations and notifiable
diseases, for the purpose of identifying risk factors based on geolocation (Jardine et al.
2014).

In the personal injury area, Allscripts software has been used to provide timelines for
body mass and body maps showing sites of previous injury. NodeXL software analyzed
Twitter user data by searching for keywords like polio (Shneiderman et al. 2013). This
type of data mining with large amounts of data can help guide medical researchers by
uncovering new relationships in the data.

<!-- PDF page 191 -->

4anotier use Of Gala Visualization is tO Create Gata Mapping. in a stucy on madnaging
surgical outcomes, hierarchical mappings, called treemaps, of retrospective surgery data
were evaluated as one way to help busy surgeons assess 30-day risk-adjusted surgical
outcomes, surgical errors, and time to complete the surgery (Hugine et al. 2014). Results
indicated that treemap visualizations were useful, but further research was needed into the
optimal data displays for the data.

Data Analysis

Exploratory Data Analysis

Before choosing the statistical method or algorithm for analyzing a given data set, data
analysts can perform some exploratory data analysis (EDA). At this stage, descriptive
statistics can be used to check the distribution, summary of the data, correlation among
variables, and similarities and differences among different samples. If the data set is
highly complex with a huge number of variables (for example, >1,000). it could take
quite a while to finish this step.

In SPSS, Python, and R. there are methods for obtaining descriptive statistics for all
numerical variables in a loaded data set. For instance, in SPSS, options for descriptive
statistics, such as mean, sum, standard deviation, variance, range. minimum, maximum,
standard error mean. kurtosis, and skewness, can all be shown on one page. One simply
needs to determine what descriptive statistics are needed for the specific analysis. In R,
summary method can provide mean, median, 25th and 75th quartiles, minimum, and
maximum. If the Hmisc package is installed. the describe method can provide more
details, such as the number of data items; number of missing values: number of unique
values; 5, 10, 25, 50, 75, 90, and 95th percentiles: and five lowest and five highest values.
In Python, after data are loaded with the Pandas package, the describe method can
provide a summary for each variable in the data set, such as the number of data items,
mean, median, standard deviation, minimum, maximum, and 25th and 75th percentiles.

If the variables are not numerical, such as nominal and ordinal data, most of the
summary statistics are not applicable, as there is no way to calculate mean, standard
deviation, and variance on this type of data. For nominal data, one can determine the
frequency of each category and identify the one with the highest frequency (mode). For
ordinal data, one can do the same as on nominal data. Additionally, because the values of
ordinal data have a specific order, it is also possible to determine the median of the data.

Correlation can be calculated between variables to determine whether two variables are
highly correlated. In some studies, the results of one single lab test could be shown in two
different columns with different units. When one performs data analysis or statistical
modeling, only one of these two should be used. This issue can be detected by carefully
reading the data dictionary if available or by calculating the correlation coefficient
between these two variables. For instance, among the lab data in the National Health and
Nutrition Examination Survey (NHANES), one of them is the measure for high-density
lipoprotein (HDL: CDC 2020). There are three columns in this data file: SEQN.
LBDHDD, and LBDHDDSI (Figure 8.6). The first column is the respondent sequence
number, the second one is HDL-cholesterol in mg/dL and the third one is HDL-
cholesterol in mmol/L. The second and the third columns have the same information.
Because the units are different, the values in these two columns are different as well. If a
data analyst did not read the data dictionary carefully. he or she might consider these to be
two different variables. However, if he or she calculated the correlation coefficient, the
result would be 1.0, which would clearly indicate the close relationship between these
two variables.

<!-- PDF page 192 -->

SS OS SSO eee

0 93705.0 60.0 1.55
1 =93706.0 47.0 1.22
2 93707.0 68.0 1.76
3 93708.0 88.0 2.28
4 93709.0 65.0 1.68
5 93711.0 72.0 1.86
6 93712.0 48.0 1.24
7 93713.0 48.0 1.24
8 93714.0 42.0 1.09
9 93715.0 57.0 1.47

Figure 8.6. First 10 rows of the lab data for HDL

In the previous section, when data visualization was discussed, the major focus was on
individual variables. Data visualization can also be used during the EDA to show the
relationship among multiple variables. For example, a boxplot can be used to show the
minimum, maximum, median, 25th and 75th quartiles of three variables, A, B, and C (see
Figure 8.7). The information could be used to guide the further analysis of these
variables. For instance, if one wants to figure out whether the difference of means
between two variables is statistically significant, one might want to start with a test on B
and C, and then A and C. Similarly, a scatterplot can be very useful to show the
relationship between two variables, which can be used to guide the method selection for
regression. For instance, if the relationship between two variables is linear, one can use a
linear regression to build a statistical model. If the relationship is not linear. a higher
order regression is needed, or one variable might need to be transformed before
performing the regression, for instance, applying a log or exp function on the variable.

Inferential Statistics

In the EDA, descriptive statistics can be used to provide a general idea about the
individual variables and the relationship between variables. In the descriptive statistics,
all the results are based on the data itself and the results are only about the data available
in the sample. If one wants to draw conclusions about a population from the sample.
inferential statistics are needed. For example. using descriptive statistics, we can easily
calculate the means of two samples, A and B. In some cases, they are equal or have a
small difference. However, the values of these two sample means alone cannot tell us
whether the means of the two corresponding populations are equal or have a statistically
significant difference. To find the desired answer for the two populations, one can
perform hypothesis testing in inferential statistics.

<!-- PDF page 193 -->

wo 4 ——
‘
! ——
+4 1 H
8 ' 1
a4 i
Ss -
of
y
' '
T T T
A B Cc

Figure 8.7. Boxplot for three variables
» Expand/collapse Extended Description

In hypothesis testing. there are two hypotheses: one is called the null hypothesis and
the other is called the alternate hypothesis. For the example mentioned above, here are the
statements for the null hypothesis and alternate hypothesis:

¢ Null hypothesis: There is no difference between the mean of A and the mean of B.
e Alternate hypothesis: There is a difference between the mean of A and the mean of B.

‘We can choose a statistical test according to the nature of the samples and conduct the
hypothesis testing. The result will report some statistics and they are different for
different statistical tests, but one of them would be a p value. Typically, 0.05 is used to
determine statistical significance. If the p value is less than 0.05, the findings are unlikely
to be due to chance (5 percent); therefore, we reject the null hypothesis. In other words, if
p is smaller than 0.05, the conclusion is that there is a statistically significant difference
between the population mean of A and B.

There are many different statistical methods for a hypothesis test. All of them are
designed with specific assumptions and for different types of data. Data analysts need to
choose the right one for the specific data. For example. if two samples have continuous
data, and they are normally distributed, one might consider using a parametric test such as
Student's t-test for the hypothesis testing. If the two samples are independent, an
independent measure t-test should be used. If the two samples are the repeated measures
of the same group of people in two different conditions, the paired sample t-test should be
used. If the two samples do not have a normal distribution, a nonparametric test should be
considered. If the two samples are independent, the Mann-Whitney test can be used:
otherwise, a Wilcoxon test could be used instead for the hypothesis testing. If there are
more than two samples and each is for one specific condition, a similar selection
procedure should be used, but the specific tests are different.

Statistical Modeling

In many cases, it is well known that one intervention (for example. a medication)
generates different outcomes in one population; however, it is not clear what specific
factors (for example, age, gender. race. weight, smoking history, comorbidities, and such)

<!-- PDF page 194 -->

contribute tO fis Cilterence and now Oig the contrioution Of each factor 1s. 10 Tine
answers to these questions, one can build statistical models and run them on the collected
data set. This is called statistical modeling.

Before one can perform the statistical modeling, two concepts must be clearly defined:
dependent variable and independent variable. Dependent variables are targets.
outcomes, responses, or class variables in a study. Their values are generated or
determined from other variables. For example. when a group of patients with the same
disease receive the same treatment. the outcome of the treatment can be better, worse, or
have no change. This outcome is a dependent variable. Independent variables are
predictors or explanatory variables and they determine the value of the dependent
variable. These are the variables we provided examples of in the previous paragraph. The
values of independent variables are collected of those patients and are not determined by
other variables. In statistical modeling, one wants to find the contribution of each
independent variable in the generation of the value of the dependent variable. For that
purpose, a frequently used technique is regression.

There are a number of regression models, such as simple linear regression, general
linear regression, and logistic regression. One can choose a model according to the nature
of the data, especially the data type of the dependent variables. and the possible
relationship between the dependent variable and independent variables.

e If the dependent variable is continuous, one can choose between simple linear
regression and general linear regression.
o If one wants to determine the linear relationship between one independent
variable and one dependent variable. simple linear regression should be used.
o If one needs to include multiple independent variables in the model, general
linear regression can be used.
e Ifthe outcome is discrete. for instance, the patient is alive or dead after the treatment,
one can use logistic regression.

For a given data set, to determine the relationship between one independent variable
and one dependent variable. one can draw a scatterplot, as shown in Figure 8.8.

<!-- PDF page 195 -->

Swerve pews

Figure 8.8. Scatterplot to show the relationship of two variables
> Expand/collapse Extended Description

Big Data Analytics

As mentioned in the first section of this chapter, one of the characteristics of big data is
that there is a wide variety of data types available for analysis. Examples include EHRs:
lab test results; digital images from CT, MRI, ultrasound. and x-rays; wearable sensor
data: patient reported outcomes; genomic data: answers to questionnaires; and data
collected by mobile health apps. One project of this type is the All of Us Research
Program created under the Precision Medicine Initiative (Sankar and Parker 2017). The
All of Us Research Program will create a research cohort of 1 million or more Americans
who have volunteered to share their genetic data. biological samples, and diet and
lifestyle information, all linked to their EHRs (Collins and Varmus 2015). The goals
include:

« Advancing pharmacogenomics, the right drug for the right patient at the right dose
© Identifying new targets for treatment and prevention

e Testing whether mobile devices can encourage healthy behaviors

e Laying a scientific foundation for precision medicine for many diseases (NIH 2022)

To analyze such a massive and heterogenous data set, big data analytics skills need to
be applied. First, all the raw data from different sources need to be extracted. transformed
into a consistent format, and loaded into cloud-based management programs. In most
cases, data analysts need to build their own programs to handle this task because it is new
to everyone. After the transformation is done and the data are in the cloud, some software
tools for big data analysis, such as Hadoop. MapReduce, and Hive, can be used to prepare
subsets of data for further analysis with more specific purposes. In this last step, many
regular data analysis tools and skills described earlier (such as data visualization,

<!-- PDF page 196 -->

Gescriptive statistics, imterentiai statistics, and statistical moceines) Can be appiiec on
those subsets of data.

There are three major challenges in big data analytics. The first one is the quality of
data. In the All of Us Research Program, some data items may have high quality, such as
the EHRs, the lab test results, and the genetic data, because they are handled by
professionals with specific training based on predetermined standards. Some data, such as
diet and lifestyle information, might be of poor quality because they are either reported
by participants or collected via wearable sensors. Poor-quality data will not generate
high-quality results.

The second challenge is to integrate highly heterogenous data together. For instance.
what is the best way to integrate wearable sensor data with genomic data? This is still an
open research question in big data analytics.

The third major challenge is the volume of the data. Let us take the genomic data as an
example. If we ignore everything else and just focus on the genome sequence itself, the
size of one genome is 3 gigabytes (GB). When it is multiplied by 1 million, the sequence
data alone will be at the scale of petabytes (PB), which has never been handled by most
data analysts in healthcare.

Besides these three major challenges. there are several other challenges in big data
analytics, including security and privacy issues. In the All of Us Research Program,
participants’ EHRs, demographics, genetic data, and their lifestyle data are collected.
When all these pieces of deidentified data are integrated together, it is possible to
reidentify individual participants. The discussion of this topic is beyond the scope of this
chapter.

Results Presentation

Presenting the results of a data analysis effectively can be a challenge. The data output
from an analysis might or might not be clear or easy to understand. When numbers are
displayed incorrectly, that can encourage false conclusions from the analysis results.
Whether presented with words, in tabular form, or in a graph or picture, it is imperative
the presentation be clear.

Tables
A table is an organized arrangement of data, usually in columns and rows. Many different
types of quantitative data can be displayed in tables. For examples of tables see tables 8.1
through 8.4. Tables should be used with care because the inclusion of too much data in a
table can increase rather than decrease confusion when presenting results.

If the decision is made to use a table, it is helpful to keep the following guidelines in
mind:

e The table should be a logical unit that is self-explanatory and stands on its own.

¢ The source of the data in the table should be specified.

¢ Headings for rows and columns should be understandable.

¢ Blank cells should contain a zero or a dash.

¢ Formatting for headings and cell contents should be consistent so that the eye is not

confused (Marc 2016, 540).

In some instances, a table can be the basis for a chart or graph to display the data. The
data visualization techniques and guidelines can still be applied to the preparation of
results presentation. The following rules can be useful for the data visualization at this
stage.

<!-- PDF page 197 -->

- ANow your audience.
. Identify the key message you want to deliver.
. Use color effectively.

we

. Adapt the diagram to the presentation medium (for example. a piece of printed paper,
a large poster, computer screen, projector, and such).

- Do not mislead the reader.

. Avoid “chartyunk.” or unnecessary details in the diagram.

. Give message a higher priority than beauty of the diagram.

. Use the right tool for creating the data visualization. (Rougier et al. 2014)

OiIDY

The steps described for data analysis are the typical steps data analysts will go through
when they start a new project, especially in recent years. because it has become much
easier to collect various types of healthcare data. On the other hand, one does not
necessarily need to go through all the steps described earlier. In some cases, when the
data are well organized, and the quality of data is high, data analysts might not need to
perform much data preprocessing but may directly start EDA. In other cases, data
analysts might need to spend a significant amount of time on data preprocessing if the
data are extremely messy and the data quality varies widely. Beyond statistical modeling,
data analysts might also use other data analytics techniques on the data sets, such as
applying machine learning algorithms to the data and making predictions from the data,
which is the topic covered in detail in the next chapter.

Case Study: National Health and Nutrition

Examination Survey

The NHANES is a program designed to assess the health and nutritional
status of adults and children in the United States. This program began in the
early 1960s and a number of surveys have been conducted since then. The
surveys include interviews and physical examinations. The interviews collect
data such as demographics, socioeconomic status, dietary, and health-
related issues. The physical examinations collect medical, dental, and
physiological data, and laboratory test results. Each year, about 5,000
persons identified nationwide participate this survey. The collected data are
deidentified and made publicly available. Therefore, students can access the
data and conduct a wide variety of analyses. For instance, the NHANES
data can be used to figure out the prevalence of major diseases and risk
factors for diseases. The findings from the data analysis can be used to
inform decision-making at the national level.

Case Study: MIMIC-III Data Set

The Medical Information Mart for Intensive Care (MIMIC-III) is a database
comprising deidentified health-related data associated with more than
40,000 patients who stayed in critical care units of the Beth Israel
Deaconess Medical Center between 2001 and 2012 (Johnson et al. 2016).
Although the data set itself is freely available, because MIMIC-III contains

<!-- PDF page 198 -->

MOCO THUMTGUOI GQUUUL TOG! Vales Cale, th IOQUNOS CIOUCHIUaGHIY VEIUIo
access. To help data analysts to determine whether the MIMIC-III data set is
useful for their studies before requesting full access to the database, a demo
subset was created with data for 100 patients (Johnson et al. 2016). Data
analysts can use this freely available demo set to perform missing data
handling, data transformation, and data visualization so that they can have a
better idea about the data set.

Chapter 8 Review Exercises

Indicate whether the following statements are true or false.
1. Data visualization methods can be applied to medical, healthcare, and geographic
information systems and census and personal health data.
2. Salaries collected in ranges of 0—25,000, 26.000—30,000. and such, are continuous
data.
3. Imputation procedures for a research project do not need to be documented in the
resulting paper.
4. Replacing too much data by imputation can bias your study.
5. Data standards are needed to facilitate interoperability of diverse systems.
6. Structured data can come from webpage drop-down lists and check boxes.
Discussion
7. Describe the types of data, as well as the relationship between data and information.
8. Compare and contrast the methods of collecting structured and unstructured data.
List one disadvantage of each type of data.
9. Design an appropriate data presentation for displaying the length of stay in the
transfers table in the MIMIC-III demo data set. Justify the choice of your graph.
10. Explore the NHANES data set and propose a data science project, indicating the

variables that might be useful for the project. There are many variables in this data
set.

11. Explain what big data are and how they are used.

<=3—___—

AHIMA. 2017. Pocket Glossary of Health Information Management and
Technology, Sth ed. Chicago: AHIMA Press.

Ash. J. S., D. F. Sittig, E. M. Campbell, K. P. Guappone, and R. H. Dykstra. 2007. Some
unintended consequences of clinical decision support systems. AMIA Annual
Symposium Proceedings 2007:26-30.

Centers for Disease Control and Prevention (CDC). 2020. “NHANES 2017-2018
laboratory data.” https://wwwn.cdc.gov/nchs/nhanes/search datapage.aspx?Compon
ent=Laboratory&CycleBegin Year=2017

Centers for Disease Control and Prevention (CDC). 2022. “Mortality statistics.” http://
www.cde. gov/nchs/nvss/deaths htm.

<!-- PDF page 199 -->

VCoKIUK, U.. and Vl. Nayri. 2Ui1. ihe effects of methods of imputation for missing values
on the validity and reliability of scales. Educational Sciences: Theory and Practice
11(1):303-309.

Collins, F. S., and H. Varmus. 2015. A new initiative on precision medicine. New
England Journal of Medicine 372(9):793—795. doi:10.1056/NEJMp 1500523.

Endicott, M. 2014. Transitioning from E codes in ICD-9-CM to V, W. X, Y codes in
ICD-10-CM. Journal of AHIMA. http://journal ahima.org/2014/08/13/monthly-code-
cracker-transitioning-from-e-codes-in-icd-9-cm-to-v-w-x-y-codes-in-icd-10-cm/ .

Fenton, S$. H. 2006. “Structured or unstructured? Options for clinician data entry in the
EHR.” American Health Information Management Association. http://bok.ahima.o
1g/doc?oid=63115.

Gartner, Inc. 2013. “Big data definition.” IT Glossary. http://www. gartner.com/it-glossar
yibig-data’.

Green, S. B., and N. J. Salkind. 2016. Using SPSS for Windows and Macintosh, 8th
ed. Upper Saddle River, NJ: Pearson.

Hugine, A. L., S. A. Guerlain, and F. E. Turrentine. 2014. Visualizing surgical quality
data with treemaps. Journal of Surgical Research 191(1):74-83. doi: 10.1016/}.jss.2
014.03.046.

Jardine, A., N. Mullan, O. Gudes, J. Cosford, S. Moncrieff, G. West, X. Jianguo, G. Yun,
and P. Somerford. 2014. Web-based geo-visualisation of spatial information to
support evidence-based health policy: A case study of the development process of
HealthTracks. Health Information Management Journal 43(2):7—16. doi:10.12826/
18333575.2014.0004.

Johnson, A. E. W., T. J. Pollard, L. Shen, L. H. Lehman, M. Feng, M. Ghassemi, B.
Moody, P. Szolovits, L. A. Celi, and R. G. Mark. 2016. MIMIC-III, a freely accessible
critical care database. Scientific Data 3:160035. https://physionet.org/content/mimici
ii-demo/1.4/.

Johnson, $. B., S. Bakken, D. Dine, S$. Hyun, E. Mendonga, F. Morrison, T. Bright, T.
Van Vleck, J. Wrenn, and P. Stetson. 2008. An electronic health record based on
structured narrative. Journal of the American Medical Informatics Association
15(1): 54-64. doi:10.1197/jamia.M2131.

Komenda, M.. M. Vita. C. Vaitsis, D. Schwarz. A. Pokorna, N. Zary. and L. Dugek.
2015. Curriculum mapping with academic analytics in medical and healthcare
education. PLoS ONE 10(12):1-18. doi:10.1371/journal.pone.0143748.

Marc. D. 2016. Data Visualization. Chapter 18 in Health Information Management
Concepts Principles, and Practices, 5th ed., edited by P. Oachs and A. Watters.
Chicago: AHIMA.

Mishra, P., C. M. Pandey, U. Singh, A. Gupta, C. Sahu, and A. Keshri. 2019. Descriptive
statistics and normality tests for statistical data. Annals of Cardiac Anaesthesia
22(1):67—72. https://doi.org/10.4103/aca ACA_157_18.

National Institutes of Health (NIH). (2022). “The Precision Medicine Initiative.” https://
www_nth gow/sites/default/files/research-training/initiatives/pmi/pmi-infographic pdf.

National Library of Medicine (NLM). 2022. “Value Set Authority Center.” https://vsac.n
Im_nih.gov/.

Rosenbloom, S. T., H. Denny, N. Xu, N. Lorenzi, W. W. Stead, and K. B. Johnson. 2011.
Data from clinical notes: A perspective on the tension between structure and flexible

<!-- PDF page 200 -->

cocumentation. Journal of the American Medical informatics Association
18(2):181—186. doi: 10.1136/jamia.2010.007237.

Rougier, N. P.. M. Droettboom, and P. E. Bourne. 2014. Ten simple rules for better
figures. PLOS Computational Biology 10(9):e1003833. doi: 10.1371/journal.pebi.1
003833.

Safran, C., M. Bloomrosen, W. E. Hammond, S. Labkoff, S. Markel-Fox, P. C. Tang, and
D.E. Detmer. 2007. Toward a national framework for the secondary use of health
data: An American Medical Informatics Association white paper. Journal of the
American Medical Informatics Association 14(1):1—9. doi:10.1197/jamia.M2273.

Sankar, P. L., and L. S. Parker. 2017. The Precision Medicine Initiative’s All of Us
Research Program: An agenda for research on its ethical. legal, and social issues.
Genetics in Medicine 19(7):743—750. doi:10.1038/gim.2016.183.

Shaw, P. L., and D. Carter. 2015. Quality and Performance Improvement in
Healthcare: Theory, Practice, and Management, 6th ed. Chicago: AHIMA.

Shneiderman, B., C. Plaisant, and B. W. Hesse. 2013. Improving healthcare with
interactive visualization. Computer 46(5):58—66. doi: 10.1109/MC.2013.38.

US Census Bureau. 2020. “2020 Census illuminates racial and ethnic composition of

-measures-reveal-united-states-population-much-more-multiracial html -

van Mulligen, E. M., H. Stam, and A. M. van Ginneken. 1998. Clinical data entry.
Proceedings / AMIA Annual Symposium. AMIA Symposium, 81-85.

ADDITIONAL RESOURCES

Centers for Disease Control and Prevention (CDC). 2013. International Classification
of Diseases, 10th rev, Clinical Modification (ICD-10-CM). http://www.cdc.gov/nch
s/icd/icd10cm_.htm.

Centers for Medical and Medicaid Services. 2016. ICD-10-PCS. https://www.cms.gov/
Medicare/Coding/ICD 10/downloads/pces_final_report2012.pdf.

Department of Health and Human Services (HHS). 2012. “Administrative
simplification: Adoption of a standard for a unique health plan identifier: Addition to
the National Provider Identifier requirements; and a change to the compliance date for
the International Classification of Diseases, 10th ed. Final Rule.” Federal Register. ht
tps://www_federalregister. gov/documents/2012/09/05/2012-21238/administrative-sim
plification-adoption-of-a-standard-for-a-unique-health-plan-identifier-addition-to .

Department of Health and Human Services (HHS). 2015. “Health IT Standards
Committee.” https:/www healthit. gov/FACAS/health-it-standards-committee.

Health Story Project. 2013. http://www_healthstory.com/.

Ramanathan, T., C. Schmidt, A. Menon, D. Pepin, M. Penn. 2015. “Issue brief: Federal

:

public health laws supporting data use and sharing.” https://www.cdc.gov/phlp/docs/d
atasharing-laws.pdf.
