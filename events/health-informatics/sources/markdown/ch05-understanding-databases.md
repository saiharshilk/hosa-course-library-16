# Chapter 5: Understanding Databases

Source: https://archive.org/details/introduction-to-health-informatics-third-edition-ahima/page/n233/mode/2up

PDF pages: 97–119 (23). Text recovered by OCR (tesseract) because the PDF's own text layer is scrambled; expect recognition errors.

<!-- PDF page 97 -->

Chapter

Understanding Databases
By Jacqueline Woeppel, ScD, MBA

Learning Objectives

e Identify the difference in flat data files versus relational databases

« Apply basic SQL commands to select data for reporting and analysis

© Utilize a data dictionary to understand data attributes

e Discover the role of data modeling in database maintenance and design
¢ Understand the various types of data resources

¢ Understand importance of Data Marts and Data Warehouse

=<—_—_\

Cardinality

Clinical data warehouse
Column-delimited data
Comma-separated values (CSV)
Data dictionary

Data flow diagram

Data mart

Data model

Data table

Data warehouse

Database

Database management system (DBMS)
Decision support databases
Diagram 0

Entity relationship diagram (ERD)
Extract, transform, and load (ETL)

<!-- PDF page 98 -->

rien

Flat file

Foreign key

Join

Method

Normalization

Not Only Standard Query Language (NoSQL)
Object-oriented databases
Ontology

PostgreSQL

Primary key

Record

Relational databases

Select query

Structured Query Language (SQL)

Healthcare is a data-rich industry. On the operational and financial side of healthcare,
claims are generated and submitted for payment. Payment transactions are then sent back
to the provider. On the clinical side of healthcare, countless diagnostic tests are performed.
and the results of those tests are provided back to practitioners and providers. Both
operational and clinical data are used for healthcare services research and process
improvement projects. The introduction of the electronic health record (EHR) and
sophisticated electronic medical record systems have increased the amount of data
available in the healthcare setting exponentially. Governmental programs such as The
Centers for Medicare and Medicaid Services (CMS) Quality Payment Program (QPP).
Merit-based Incentive Payment Programs (MIPS), value-based purchasing programs and
the formation of Accountable Care Organizations (ACOs) are driving healthcare
providers to find ways to help improve the efficiency and effectiveness of the healthcare
delivery system.

Healthcare systems continue to expand data utilization to help support population and
public health (public health emergency (PHE) and pandemic) requirements. To meet these
important goals, data must be organized to ensure any resulting analysis and reports are
timely and accurate. Databases give foundational structure to the raw data and facilitate
the manipulation of data to meet the evolving needs to achieve these goals.Database
Terminology

Prior to studying the various types of databases and database management systems
(DBMSs). it is important to have a common set of terminology to describe the various
components of a database. Databases can be envisioned as a collection of data tables. The
most common form of a data table found in practice is a worksheet within a spreadsheet.

Data tables include records or rows and fields or columns. For example, table 5.1
represents a table of patients and their associated appointments. The fields in this
table represent data elements describing attributes of the appointment (provider, date, and
time). A collection of fields that are related are placed in the same record. The records in
this table represent the data describing the patient's appointment. Records in a data
table may represent patient demographic information, attributes of a service provided to a
patient, or contain diagnostic or procedural codereferences, such as the ICD-10-CM,
ICD-10-PCS, and current procedural terminology (CPT).

Table 5.1. Patients and their appointments

<!-- PDF page 99 -->

PatientID | ProviderID | Appointmenth scope="col"ate | AppointmentTime
ABD239 SMI123 1/23/2023 9:00 a.m.

DIR235 SMI123 1/23/2023 9:30 a.m.

JKF764 SMI123 1/23/2023 10:00 a.m.

Sets of records include a common set of fields and those related to the same business
purpose or focus are collected together into a data table. Common data tables found in
healthcare include information on the following:

e Patient demographics

e Physician specialty and licensure
e Charge description master

¢ Patient services

A collection of data tables is called a database. Databases can have a variety of
structures and may be created and maintained using a database management system
(DBMS). A DBMS provides a method for adding. updating, or deleting data and also
supports methods for extracting data for various purposes to support organizational
decision-making (for example, productivity .quality measures and staffing requirements).

Types of Databases

To decide on the type of database that is most appropriate for storing data, the user must
answer some key questions:

¢ How many records will the database contain (currently and in the foreseeable
future)?

e How do the fields (variables) relate to each other?

« What database tools are available for use?

¢ How will the data be pulled or queried from the database?

The answers to these questions will drive the database type. There is typically not a
right or wrong answer in database design. If the database is robust enough to hold all of
the information required and extracting information is straightforward, then it should be
considered a good quality design. The two most common types of data storage used in
practice are flat files or data tables and databases. Databases can be further segmented
into those that are relational or those that are not relational. Relational databases include
tables that are related by common fields called keys. Nonrelational databases, including
object-oriented databases, hierarchical databases, and Not Only Standard Query
Language (NoSQL) databases, are used in healthcare because they allow flexibility in
the storage and retrieval of non-structured data such as images and free-text note fields
commonly found in EHRs. NoSQL use is growing today, driven by cloud computing and
big data. Companies such as Oracle, Amazon, and Google are leading the way as
alternatives to SQL-only database manipulation.

Flat Files

If the data structure is relatively simple, then a flat file or spreadsheet might be the right
type of data storage. A flat file is a text file, usually delimited by a comma or tab, with
one record found on each row. It has only one table of data. For instance, if a practice

<!-- PDF page 100 -->

Manager Wishee to tack Mie number Of records Cocec Oy cach employee, tien the lat te
displayed in table 5.2 is sufficient.

This structure allows the manager to see who is the most or least productive and can be
expanded by adding additional columns to track more days. A series of flat files or
individual spreadsheets could be used to track other information about the employees
such as credentials or continuing education units (CEUs). If the number of additional
attributes is small, then they may be added to the records displayed in table 5.2. If there is
a large number of additional attributes, they can be stored in a second flat file.

Flat file databases may be stored in a number of formats. Traditional spreadsheet
worksheets, such as those found in Microsoft Excel, are the most common format found
in business applications. Flat files may also be stored in text files as columns of data or
with the fields delimited by a character. The data in table 5.2 are column-delimited data
(a flat file database format where information is stored in text files as columns of data).
The same data are shown in table 5.3 as a comma-separated value (CSV) file (a flat file
database format where fields are delimited by a comma). Column-delimited data must be
accompanied by documentation, or a data dictionary, that lists the order and position of
the variables so that the data may be interpreted properly. CSV files might include the
variable names in the first row. If not, then they also require documentation to identify the
variables in each column.

Flat data tables have an intuitive two-dimensional format of rows and columns. The
number of rows and columns is limited only by the software tool used to store and
analyze the data. If a spreadsheet program is used to store the data, then formulas may be
embedded into the table structure and are stored as part of the data table, as one can do in
Microsoft Excel. A flat data table can be sorted or filtered to select particular values of the
variables.

Table 5.2. Flat file
Employee | Monday | Tuesday | Wednesday | Thursday | Friday | Weekly Total

Anne 4 9 6 6 5 30
Nicholas 6 10 7 3 6 32
Zach 4 7 9 8 4 32

Table 5.3. Comma-separated values

Employee, Monday, Tuesday, Wednesday, Thursday, Friday, Weekly Total
Anne,4,9,6,6,5,30

Nicholas,6,10,7,3,6,32

Zach,4,7,9,8,4,32

The first important limitation of storing data in flat tables is that the design does not
define and maintain relationships between variables in separate tables. This limits the
ability to cross-check values for data integrity with those variables stored in the same
table. For instance, if the charge description master (CDM) includes CPT codes. the
validation of the CPT code could only be accomplished by relating the CDM in one
table to the CPT code table using the CPT code. The second limitation is that the same
data element might need to be stored in multiple tables to allow for useful reporting. Data
redundancy is not a good practice in database design and can cause serious data integrity
issues when a variable is updated in one table. but not the others in which it is stored. If
the tables used to store the various data elements need to be combined or must be

<!-- PDF page 101 -->

ValiGated against cach Otfer to ensure Gala integrity, ten 4 relational Catabase 15 4 Detier
choice.

Relational Databases

Relational databases were first conceptualized by Edgar F. Codd. He proposed that data
should be stored in a way that allowed users to query and analyze data without having to
restructure it (Codd 1970, 377). As an example, a data analyst wished to create a report of
the number of patients served by zip code and clinical department. The data reside in two
tables. One holds the patient demographic information. The second holds the information
about the patient's visit, including the clinical department. If the database is stored in flat
files, then the clinical department must be added to the first file or the zip code must be
added to the second file. If the database is relational, then the two tables can be joined or
linked using the patient identifier as a common data element.

In a relational database, data with a common purpose, concept, or source are arranged
into tables. The relationship between the tables is displayed in an entity relationship
diagram (ERD). An ERD is defined as “a specific type of data modeling used in
conceptual data modeling and the logical-level modeling of relational databases”
(AHIMA 2017). In essence, ERD visually illustrates the relationship between different
entities such as patients and items. ERD may be used in industries such as engineering.
business, and healthcare. Figure 5.1 displays a simple ERD relating a patient information
table to a table containing the dates of service for each visit for all patients. This ERD
shows that the patient information and visit tables are related by the PatientID variable.

Relational databases are structured in a way that helps ensure data integrity. Notice that
in figure 5.1, one variable in each table has an icon of a key next to it. These are the
primary keys in each of the tables. The primary key uniquely identifies the row in the
database. PatientID uniquely identifies a row in the patient information table and
AccountNumber uniquely identifies the row in the visits table. Properly defining the
primary key field in a table prevents the addition of duplicate values of that field in the
tables. A foreign key is a variable in one table that is a primary key in another table. In
this example, PatientID is a foreign key in the visits table.

Patient Info Visits
— ¥ Patient—ID ¥ AccountNumber

First Name PatientiD
Last Name Service From Date
MI Service To Date
Address Department
Address2
City
State
Zipcode
Insurance ID
Insurance Company
Insurance Plan

Figure 5.1. Entity relationship diagram
> Expand/collapse Extended Description

Used with permission from Microsoft.

<!-- PDF page 102 -->

ife ime extending if figure 9.1 from the Patientil’ Variadie in the patient miormmation
table to the PatientID variable in the visits table indicates that these two tables are related
through the PatientID field. Cardinality represents the relationship between the two
tables. Cardinality for each table refers to the number of elements in each table. Table 5.4
presents three types of relationship cardinality in relational databases:

1. One-to-one: Each row in one table relates to one and only one row in the other.

2. One-to-many: Each row in one table may relate to many rows in a second table: each
row in the second table relates to only one row in the first table.

3. Many-to-many: Each row in one table may relate to many rows in a second table:
each row in the second table may relate to many rows in the first table.

Carefully defining the variables in each table and the primary key fields for each
table is the first step in ensuring data integrity. Data redundancy or duplication should be
avoided in a relational database. The practice of normalization of a database prevents
duplication of data elements and ensures the data all conform to a standard. There are
three forms of normalization:

1. First Normal Form
a. Eliminate repeating groups in individual tables
b. Create a separate table for each set of related data
c. Identify each set of related data with a primary key
2. Second Normal Form
a. Create separate tables for sets of values that apply to multiple records
b. Relate these tables with a foreign key
3. Third Normal Form
a. Eliminate fields that do not depend on the key (Microsoft 2022).

Table 5.4. Cardinality

Cardinality Table A Table B Explanation

One-to-one (1:1) | Patient ID Discharge Each patient has only one discharge
Discharge status code status code; each discharge status code

status code | Definition has only one definition.

One-to-many Account Account Each account may have many
(1:N or 1:2) number number associated diagnosis codes.
Patient name | Diagnosis

code

sequence

ICD-10-CM

diagnosis

code
Many-to-many | Account Account Each account may have multiple bill
(N:N or 2:2) number number types and bill dates. Each bill type and

bill date may have multiple payments.

Bill type Bill type
Bill date Bill date
Payment
amount

<!-- PDF page 103 -->

Case Study: Normalizing Data Tables

In this case study, the flat data table included in table 5.5 will be converted to
a relational database with a normalized form. When data are normalized, the
data in one flat file may result in a number of tables.

The first normal form requires that the repeating groups be eliminated,
separate tables be created for each set of related data, and each resulting
table have a primary key. In table 5.5, the variables may be segmented into
patient information (table 5.6) and service information (table 5 7).

The services table may be further broken down into a revenue code
definition table, services by account number, and a CDM table. These are
displayed in tables 5.7a, 5.7b, and 5.7c.

The final step in first-order normalization is to identify the primary key fields
in each table. The primary key for the visits table is the account number. The
primary key in table 5.7a is a combination of the account number and the
CDM item. The primary key in table 5.7b is the CDM item, and, finally, the
primary key in table 5.7c is the revenue code.

By eliminating repeating rows, the tables now actually conform to the
second normalized form. Recall that the second normalized form requires
that separate tables be created for sets of values that apply to multiple
records and that the tables be related with a foreign key.

The ERD displayed in figure 5.2 shows the relationships between the
normalized tables. Notice that the field names were converted to single
words by inserting an underscore between the words in the original variable
names. It is best practice to use single-word variable or field names and
table names to simplify the syntax for writing queries and reports.

The final step in normalization is to check the third normalized form. To
conform to the third normalized form, all fields that do not depend on a key
(primary or foreign) must be eliminated. The tables in figure 5.2 do not
include any fields that do not depend on the key fields and therefore the
tables are completely normalized.

Object-Oriented Databases

Object-oriented databases are designed to handle data types beyond text and numbers.
Flat file and relational databases were developed to store data that fits into rows and
columns. Object-oriented databases may be used to store images or videos. In healthcare,
object-oriented databases may be used to store images from an MRI or an x-ray, or even
an audio file capturing the heartbeat heard during a prenatal ultrasound. The building
blocks of an object-oriented database are the objects, as opposed to the tables in a
relational database system.

An object-oriented database stores two types of information about the object. The first
element is the data itself (audio clip, image, video file, and such). The second element
stored describes how to use the data and is called the method. The expansion of EHRs
requires the storage of many objects beyond the simple rows and columns of numbers and.
text that may be stored in relational databases.

Database Management Software
To access and manipulate a database, it must reside in a software tool. The choice of
database software depends on the type of database. the size of the database. and the

<!-- PDF page 104 -->

cComipiexity Of the reiationsiips between the Catadase Ciements. Nelationai Gatabases are
found most often in practice. The most common relational database software applications
include Microsoft Access, Oracle, MySQL. and Microsoft SQL Server. PostgreSQL is an
object-relational database management system. In other words, PostgreSQL can manage
relational databases with tables. It can also manage various types of objects, such as
audio, video, and images.

Microsoft Access is typically run from a workstation and is appropriate for smaller
department-specific applications. It is also useful for prototyping larger enterprise-wide
database systems. Once the number of users expands and Access can no longer efficiently
accommodate the database. the database might require a more sophisticated software
application. Microsoft offers a wizard that allows users to convert an Access database to a
SQL Server database (Microsoft 2021). page 12

Table 5.5. Normalized data

MRN | Account| Date of| CDM|Revenue| Revenue code |HCPCS|Units| Charge
number |service|item| code definition code

123ABC |1 011011 |L01 |0300 LABORATORY OR |36415 |1 $55.75
LAB

123ABC |1 011011 |LO2 |0300 LABORATORY OR |84066 |1 $51.50
LAB

123ABC |1 011011 |L03 | 0301 LAB/CHEMISTRY |84153 |1 $92.25

123ABC | 1 011011 | C01 | 0331 CHEMOTHERIINJ |96402 |1 $168.50

123ABC | 1 011011 |D01 | 0636 DRUGS/DETAIL J9217 (1/1 $507.77
CODE

987ZYX |2 010411 |D02 |0250 PHARMACY 6 $306.04

987ZYX |2 010411 |S01 |0270 MED-SUR 1 $11.25
SUPPLIES

987ZYX |2 010411 |S02 |0270 MED-SUR A6257 =|1 $0.42
SUPPLIES

987ZYX |2 010411 |L04 | 0305 LAB/HEMATOLOGY | 85025 |1 $107.00

987ZYX |2 010411 |C02 | 0335 CHEMOTHERP-IV | 96413 |1 $495.00

987ZYX |2 010411 |E13 |0510 CLINIC 99213 |1 $136.50

987ZYX |2 010411 |D03 | 0636 DRUGS/DETAIL J2405 =|8 $50.65
CODE

987ZYX |2 010411 |D04 | 0636 DRUGS/DETAIL J9305 | 100 $10,714.56
CODE

987ZYX |3 020611 |S03 |0270 MED-SUR 1 $11.25
SUPPLIES

987ZYX |3 020611 |S02 |0270 MED-SUR A6257 =|1 $0.42
SUPPLIES

987ZYX |3 020611 |E13 |0510 CLINIC 99213 |1 $136.50

Table 5.6. Patient information

Patient_ID | Account_Number | Service_Date

123ABC 1 01/10/2011

987ZYX 2 01/04/2011

<!-- PDF page 105 -->

[987ZYX Ls

| 02/06/2011 |

Table 5.7. Service information

Services
Account | CDM | Revenue Revenue code HCPCS |Units| Charge
number item code definition code
1 01 0300 LABORATORY OR 36415 1 $55.75
LAB
1 Lo2 0300 LABORATORY OR 84066 1 $51.50
LAB
1 103 0301 LAB/CHEMISTRY 84153 1 $92.25
1 co1 0331 CHEMOTHERIINJ 96402 1 $168.50
1 DOo1 0636 DRUGS/DETAIL CODE | J9217 1 $507.77
2 D02 0250 PHARMACY 6 $306.04
2 $01 0270 MED-SUR SUPPLIES 1 $11.25
2 $02 0270 MED-SUR SUPPLIES | A6257 1 $0.42
2 Lo4 0305 LAB/HEMATOLOGY | 85025 1 $107.00
2 c02 0335 CHEMOTHERP-IV 96413 1 $495.00
2 E13 0510 CLINIC 99213 1 $136.50
2 D03 0636 DRUGS/DETAIL CODE | J2405 8 $50.65
2 D04 0636 DRUGS/DETAIL CODE | J9305 100 | $10,714.56
3 S03 0270 MED-SUR SUPPLIES 1 $11.25
3 $02 0270 MED-SUR SUPPLIES | A6257 1 $0.42
3 E13 0510 CLINIC 99213 1 $136.50

Table 5.7a. Services

Services

Account number

CDM item

LO1

LO2

LO3

co1

DO1

Do2

$01

$02

Lo4

co02

E13

[rel relr[r [rel uel safsa]s]s]s

D03

<!-- PDF page 106 -->

2 DO4 100
3 S03 1
3 S02 1
3 E13 1

Table 5.7b. Charge description master

Charge description master
CDM item| Revenue code| HCPCS code| Unit charge
co1 0331 96402 $168.50
c02 0335 96413 $495.00
DOo1 0636 J9217 $507.77
D02 0250 $51.01
DO3 0636 J 2405 $6.33
Do4 0636 J 9305 $107.15
E13 0510 99213 $136.50
L01 0300 36415 $55.75
Lo2 0300 84066 $51.50
LO3 0301 84153 $92.25
Lo4 0305 85025 $107.00
$01 0270 $11.25
$02 0270 A6257 $0.42
$03 0270 $11.25

Table 5.7c. Revenue codes

Revenue code | Revenue code definition
0250 PHARMACY

0270 MED-SUR SUPPLIES

0300 LABORATORY OR LAB

0301 LAB/CHEMISTRY

0305 LAB/HEMATOLOGY

0331 CHEMOTHERIINJ

0335 CHEMOTHERP-IV

0510 CLINIC

0636 DRUGS/DETAIL CODE

<!-- PDF page 107 -->

Visits Services

¥ Account _Number Sl} 8 Account_Number
Patient_ID ¥ COM_ttem
Service_Date Units

COM
V COM Item
Revenue Code
HCPCS_Code
Unit Charge

Revenue Codes

P Revenue_Code
Definition

Figure 5.2. Relationships between normalized tables
» Expand/collapse Extended Description

Used with permission from Microsoft.

Check Your Understanding 5.1

Answer the following questions.

1. Which database type stores both the data element and the method for its use?
a. Relational database
b. Object-oriented database
c. Hierarchical database
d. Flat file database

2. A primary key
a. Uniquely identifies a record
b. Contains only numerical values
c. May be repeated across rows
d. Represents the relationship between two fields

3. Comma-Seperated Values (CSV) is:
a. information stored in columns
b. stores information separated by commas
c. Allows information to be shared in a simplified format.
d. Both B and C

Indicate whether each of the following is true or false.

4. The fields in a database represent the rows of the database.

5. The records in a database are the rows of data in the database.

6. Cardinality represents the number of elements between two tables.

Data Dictionary

<!-- PDF page 108 -->

44 Gata dictionary 1S 4 too! Mat provices metacata, Of Calta avout Gata. Por exampie, the
data element First Name might include metadata such as the field length, that it is an
alphanumeric field, and that the field is required. A key focus of a data dictionary is “to
support and adopt more consistent use of data elements and terminology to improve the
use of data in reporting. A data dictionary provides standardization to promote clearer
understanding: promotes consistent and efficient use of information: and supports better
data management” (AHIMA 2017: Dooling et al. 2014, 7).

A data dictionary should document the following attributes (or metadata) for the fields
in a data table at a minimum:

¢ Field name

¢ Table name

¢ Description of the field

¢ Data type (numerical or text, field length)
e Data frequency (required field or not)
¢ Primary or foreign key

¢ Valid values

¢ Data source

¢ Field creation date

¢ Field termination date

© Update frequency

The data dictionary in table 5.8 documents the contents of the CDM table found in the
normalization example. The details included in this table allow a user with little or no
knowledge of the contents of the table to understand the fields present and their various
roles.

Table 5.8. Data dictionary

Field |Table |Description| Data | Field Data Key? | Valid | Data Field
Name Type | Length | Frequency Values | Source| Creation | T¢
Date

CDM CDM _|CDM item Text 20 Required Primary | Alpha- | Finance | 01/01/1900
item code numeric
Revenue] CDM |UB-04 Text 4 Required Foreign | Valid HIM 01/01/1900
code revenue code revenue

code
HCPCS |CDM |CPT/HCPCS | Text 5 Foreign | Valid HIM 01/01/1900
code Level Il HCPCS
Unit CDM |Chargeper | Currency| 10 Required >= Finance | 01/01/1900
charge unit $0.00

Structured Query Language (SQL)

Structured Query Language (SQL) is the programming language that is used to
manipulate data in a relational database. SQL is sometimes pronounced “sequel.” SQL
fulfills many roles ina DBMS:

¢ SQL is an interactive query language. Users type SQL commands into an interactive
SQL program to retrieve data and display it on the screen, providing a convenient,

<!-- PDF page 109 -->

easy-to-use foo! for ac Moc Catadase queries.

¢ SQL is a database programming language. Programmers embed SQL commands into
their application programs to access the data in a database. Both user-wmitten
programs and database utility programs (such as report writers and data entry tools)
use this technique for database access.

¢ SQL is a database administration language. The database administrator responsible
for managing a minicomputer or mainframe database uses SQL to define the
database structure and control access to the stored data.

e SQL is a client/server language. Personal computer programs use SQL to
communicate over a network with database servers that store shared data. This
client/server architecture has become very popular for enterprise-class applications.

¢ SQL is an Internet data access language. Internet web servers that interact with
corporate data and Internet application servers all use SQL as a standard language for
accessing corporate databases.

¢ SQL is a distributed database language. Distributed DBMSs use SQL to help
distribute data across many connected computer systems. The DBMS software on
each system uses SQL to communicate with the other systems, sending requests for
data access.

© SQL is a database gateway language. In a computer network with a mix of different
DBMS products, SQL is often used in a gateway that allows one brand of DBMS to
communicate with another brand (Groff et al. 2010. 6).

The role of SQL as an interactive query language is described in more detail in the
following section. The other roles of SQL are beyond the scope of this text, but health
information management (HIM) professionals should be aware that SQL is far more than
just a tool used to extract data from a relational database.

SQL commands that may be used to retrieve data follow a basic structure that allows
nonprogrammers to understand and write queries. For example. a SQL command to

Hectallof the visits for a particular patient from a visits table is

Field
mination
Date

Update
Frequency SELECT * FROM visits WHERE patient_id = ‘987ZYX"

The results of the query are the two records displayed in table 5.9. This is called a

N/Select query. The purpose of a select query is to pull records that meet a certain criterion
from a particular table or combination of tables. The words SELECT. FROM, and

instructiors in the SQL command.

AnSUHERE @re intentionally capitalized in the query to indicate that they are keywords or
In this fn the two visit records for patient 987ZYX were selected from the three

‘Antreards found in the visits table. The query may be modified to present the records in a
particular|order. For instance, the records in the previous example may be sorted by

Andes¢ending service date by revising the query to include an ORDER BY statement:

SELECT Visits.Account_Number, Visits.Patient_ID, Visits.Service_Date
FROM Visits

WHERE Visits.Patient_ID=“987ZYX™

ORDER BY Visits.Service_Date DESC:

The ORDER BY clause states that the results of the query should be sorted by
descending service date. The results of this query are presented in table 5.10.

Table 5.9. Select query

<!-- PDF page 110 -->

Account_Number| Patient_ID | Service_Date
2 987ZYX 01/04/2011
3 987ZYX 02/06/2011

Table 5.10. Select query example results

Account_Number| Patient_ID | Service_Date
3 987ZYX 02/06/2011
2 987ZYX 01/04/2011

A select query may be used to combine data from two or more tables by defining a
join. For example, a SQL query to select all of the patients that received the medical
supply with the CDM item code S02 would require the services table be joined to the
visits table. The relationship between these tables is found in the ERD displayed in figure
5.2. The tables must be combined or joined based on the Account_Number field. When
more than one table is included in a query, the fields are referenced by both the table and
the field name concatenated together and delimited by a period. For example. when
referring to the field Account_Number in the visits table, the user would reference the
field as Visits Account_Number. The following select query will find the patients who
received CDM item S02:

SELECT Visits Account_Number, Visits.Patient_ID, Visits.Service_Date.
Services.CDM_Item, Services.Units

FROM Visits INNER JOIN Services ON Visits.Account_Number =
Services.Account_Number

WHERE Services.CDM_Item="So2”;

In this query, the SELECT statement includes the fields that are desired: the FROM
statement includes the two tables (Visits and Services) as well as how those two tables
should be related (Account_Number). Finally, the WHERE statement indicates only rows
where the CDM_Item is equal to S02 in the services table. The results of this query are
presented in table 5.11.

A SQL command may also be used to summarize data. In the above example, a count
of the number of visits for each patient may be generated with the following query:

SELECT Visits.Patient_ID, Count(Visits.Service_Date) AS CountOfService_Date
FROM Visits
GROUP BY Visits.Patient_ID;

Table 5.11. Join query example results
Account_Number| Patient_ID | Service_Date | CDM_Item | Units
2 987ZYX 1/4/2011 $02 1
3 987ZYX 2/6/2011 $02 1

Table 5.12. Count of service dates

Patient_ID | CountOfService_Date
123ABC 1

<!-- PDF page 111 -->

[987Z¥x [2 |

This query includes the familiar SELECT and FROM keywords, but notice that there is
now a GROUP BY statement. When a query is used to summarize data the summary
statistic and the field that designates the group to be summarized must be designated. In
the example, the SELECT statement includes a command that creates a count of the
number of service dates, Count(Visits,Service_Date). and stores that result in a new field
called CountOfService_Date. The GROUP BY portion of the query states that the counts
should be presented by Patient_ID. The result of this query is presented in table 5.12.

Check Your Understanding 5.2

Answer the following questions.
1. SQL is an acronym for
a. Sequential Query Language
b. Structured Query Language
c. Selective Question Language
d. Sequential Question Language
2. SQL is used to manipulate
a. Data in a relational database
b. Data in a flat file database
c. A data warehouse
d. Unstructured data
3. What keyword is missing from this SQL statement: SELECT name. birthdate
WHERE month(birthdate) = 12
a BY
b. FROM
c. LIST
d. GROUP

4. Which of the following SQL keywords results in an aggregation of data?
a. FROM
b. SELECT
c. GROUP BY
d. WHERE
5. A field reference of visits.patient_id refers to:
a. A field called visits in the patient_id table
b. A table called patient_id in the visits database
c. A field called patient_id in the visits table
d. Arow with a value of ‘patient_id’ in a field called visits

Data Modeling

A data model is a representation of the data to be stored in a database and the
relationships between the tables and data fields. Prior to the design of the database. the
business process to be supported by the database must be modeled. This can be
accomplished through the use of process and data flow diagrams. The components of a
database, discussed previously in this chapter, are designed and assembled in a way that
supports the business process requirements. Data modeling can be carried out using either

<!-- PDF page 112 -->

an ooject-ofientec OF af entity feiationsnip approach. ine entity relationship approach
will be outlined here.

There are two important outputs to the data modeling process. The first output is the
ERD, a graphical representation of the tables in the database and their relationships. The
second output is the data dictionary. The data model serves as the basis for the database
structure and design as documented by the ERD and data dictionary.

The process of data modeling includes three steps: the conceptual model, the logical
model, and the physical data model. The conceptual model includes a mapping of the
business requirements for the database using nontechnical terms that end users can
understand. A database that does not meet the needs of the end users is of no value, so
they must be involved in the design process at the earliest stage. The conceptual data
model is independent of the type of database that will ultimately be used to store the data.
The conceptual data model may be mapped using a context-level data flow diagram.
which maps out the database’s boundary and scope. Figure 5.3 shows a context-level data
flow diagram for the claims database example used earlier in this chapter. Notice that the
diagram does not include any field or table information. It simply displays the general
categories of data and their roles in the business process. The details regarding the actual
database structure are fleshed out in the logical modeling step.

Receives
Patient _———————> Services

Delivered by

Provider

Figure 5.3. Context-level data flow diagram

> Expand/collapse Extended Description

<!-- PDF page 113 -->

Visits
Account
Date of Service
Patient ID

Patient Information ‘
P,
Patient ID fatient ID
Account

Account

Services
Account
CDM Item
Units

CDM Item

Charge Description Master
CDM Item
Charge per Unit

Figure 5.4. Diagram0
» Expand/collapse Extended Description

The logical model is the next step in database modeling. During this phase the tables
start to take shape. The fields are not defined, but the basic contents of the tables and how
they relate are defined. In the claims data example, the tables are

¢ Patient information

¢ Visit for each patient

© Service(s) provided to patient
e Charge for service(s)

The relationships between the tables can be mapped out in a Diagram 0 data flow
diagram. A Diagram 0 data flow diagram expands on the context diagram and adds details
regarding the tables and their relationships. Figure 5.4 displays a Diagram 0 for the
claims database example.

The final step in the database modeling process is to determine the physical model.
This includes mapping out the tables, keys, and relationships using an ERD as well as
determining the DBMS and hardware to house the database. The ERD for this example is
displayed in figure 5.2. At this point in the modeling process a database type may be
selected. Because this database requires multiple tables that might need to be linked
together for reporting purposes, a relational database is the best choice for this business
process. There are a number of DBMSs that support relational database structures.
Examples include the following:

¢ Microsoft Access

<!-- PDF page 114 -->

sVLICTOSOIL OL, oerve4nr
* Oracle

* MySQL

© PostgreSQL

The choice of specific DBMS software should be based on the size and scope of the
database as well as the budget for the project.

The physical model also includes a specification of the computer hardware that will be
used to house the database. The amount of storage or disk space required for the database
should be determined prior to selecting any hardware platform. Estimating the space
required for the database currently and for the foreseeable future will help determine the
appropriate hardware and software to select for implementation of the database.

Check Your Understanding 5.3

Answer the following questions.

1. Which phase of data modeling includes a description of the business process?
a. Physical model
b. Logical model
c. Conceptual model
d. Final model

2. Which phase of data modeling describes the relationship between the data tables?
a. Physical model
b. Logical model
c. Conceptual model
d. Final model

3. What is one of the two outputs from a data modeling process?
a. ERD
b. SQL
c. NDC
d. DBMS
4. Which portion of the data modeling process maps out the relationships between the
tables?
a. Context-level data flow diagram
b. Conceptual model
c. Diagram 0
d. Diagram 2
5. The choice of which DBMS to use depends on:
a. Physical data model
b. Conceptual data model
c. Size and scope of the database
d. Availability of physical space

Data Warehouses and Data Marts

Arraying data into databases for storage and retrieval is the first step in using data for
decision-making. The case study in this chapter was a very simple database designed to

<!-- PDF page 115 -->

hoi information about tle services proviced tO 4 patient. Ulifical ance operational
databases can be found in various departments throughout a healthcare facility, including

¢ Patient accounting

© Clinical departments
e Pharmacy

© Clinical trials

¢ Marketing

© Quality measurement
¢ Finance

© Patient experience

Combining these data sources into a data warehouse 1s an effective method of making
the data accessible to a wider audience of users. A data warehouse must be designed in a
way that maintains sufficient detail so that the data are useful for research and business
intelligence (BI) activities, such as analytic purposes, and related in a way that supports
real-time access to the data by users. Data warehouses are snapshots of a variety of
databases found throughout a company that are combined for the purpose of reporting
and analysis. The data warehouse does not include the “live” or transaction data that are
used for business operations, but instead is populated by periodic downloads from the live
database. A clinical data warehouse is a database that facilitates accessing data from
many databases in one query for reporting (AHIMA 2017). The frequency of refreshing
the clinical data warehouse depends on the volatility of the underlying data (how often it
changes) and the need for timely reporting.

The key requirements for a data warehouse and business intelligence system (DW/BI)
include:

1. The DW/BI system must make information easily accessible.

2. The DW/BI system must present information consistently.

3. The DW/BI system must adapt to change.

4. The DW/BI system must present information in a timely way.

5. The DW/BI system must be a secure bastion that protects information assets.

6. The DW/BI system must serve as the authoritative and trustworthy foundation for
improved decision-making.

7.The business community must accept the DW/BI system to deem it successful
(Kimball and Ross 2013, 3).

Although these requirements were not specifically written about clinical or healthcare
data warehouses, all of the requirements still apply. The last requirement, acceptance by
the business community, is key. If the data warehouse is not accepted as the source of
truth for data used to drive operations, then there is no reason for it to exist. Data
warehouses can often become unwieldy and difficult to navigate for end users. To avoid
this issue, departments often construct data marts, which are well-organized. user-
centered, searchable databases containing information drawn from a data warehouse to
meet the users’ specific needs (such as specific data in the database; AHIMA 2017).

Data marts offer a convenient method of accessing the most relevant data elements for
a particular use case or department, but they represent a challenge in terms of data and
information govemance. As such, they are not generally accepted in large organizations
as a good solution for long-term data needs.

<!-- PDF page 116 -->

Vata Warenouses anc Gala marts are OO) methods Used tO Ofing Compiex Gata om
multiple sources to a common database for end user analysis. The data are moved from
the source to the data warehouse via a process that is called extract, transform, and load
(ETL). Extracting data is the process of copying the data into the ETL system for
manipulation (Kimball and Ross 2013, 19). Once the data are extracted, they are
essentially part of the data warehouse. Because data may come from multiple systems,
the transform step ensures the data are compatible. Any data mapping. correction, or
translation occurs during this step. The final step in moving data from the source to the
data warehouse is the load step. This is the step when the data are physically loaded into
tables that make up the data warehouse. Once the ETL process is mapped out and built, it
is often scheduled to occur at regular intervals, such as nightly or weekly. The data in the
data warehouse are then essentially a snapshot in time of the data in the source systems at
the time of the ETL process.

Decision support databases are a common example of a data warehouse. These
databases are found in many healthcare entities and may include claims data, financial
data, and quality data combined in one database to support both internal and extemal
reporting. One of the unique challenges in combining clinical data is that any release of
those data may be subject to HIPAA regulations if it includes any of the protected health
information fields such as dates or Social Security numbers (45 CFR Parts 160, 162, and
164). Any efforts to combine data into a clinical data warehouse should include the
involvement of a compliance officer or other professional with knowledge of the rules
and regulations surrounding deidentification of data and the release of identifiable data.

Much of the time and effort invested in compiling a clinical data warehouse is used to
clean and combine the data. Although clinical data are singularly focused on healthcare
and patient information, the coding systems might or might not be consistent. For
instance, pharmacy databases might include the National Drug Code (NDC) or may only
include an inventory or CDM code that only has meaning inside a particular facility or
system of facilities. The mapping between code sets and standardization of coding
systems is an age-old issue in healthcare data. The concept of common ontology or a
system of categories as a method of combining data that can be categorized by clinical
classification systems such as ICD and CPT codes as well as those categorized by clinical
nomenclatures such as Systematized Nomenclature of Medicine Clinical Terms
(SNOMED CT) has emerged. An effective ontology is “a theory of those higher-level
categories which structure the biomedical domain, the representation of which needs to
be both unified and coherent if it is to serve as the basis for terminologies and coding
systems that have the requisite degree and type of interoperability” (Smith and Ceusters
2007). A properly designed ontology could allow the automated combining of data from
many sources. Such a system would speed the design and delivery of new clinical data
warehouses.

Case Study: Stanford Medicine Research

Data Repository (STARR)

The Stanford School of Medicine has an extensive clinical data warehouse
called STARR (Stanford Medicine Research Data Repository), formally
named STRIDE (Stanford Translational Research Integrated Database
Environment) that stores data that supports clinical and translational
research (Stanford Center for Clinical Informatics 2022). STARR includes
data from both hospitals affiliated with Stanford. The hospitals use different

<!-- PDF page 117 -->

MEHNY SYSteIS GU YoU UI WalCHUUSe Is UPoIQiey WW CUMING UlG Udia Sola
across the facilities. The STARR warehouse comprises over 1.5 million
patients with over 6 million clinical data points gathered over the years.
Clinical data warehouses like Stanford’s STARR (STRIDE) are becoming
widespread as the technology advances to support the storage and access
of huge volumes of data to help with clinical research.

One project that shows tremendous promise in facilitating the combining
and sharing of clinical data is a study funded by the National Institutes of
Health called Informatics for Integrating Biology and the Bedside (i2b2;
Murphy et al. 2010). The mission of the project is to provide researchers with
a framework to combine medical record and clinical research data. The data
are stored in a deidentified format so that researchers can analyze the data
to develop hypotheses and perform initial analyses to investigate the
likelihood for the availability of patient cohorts for clinical trials. i2b2
facilitates the sharing of large amounts of standardized clinical data and yet
protects the identification of individual patients. It can be implemented using
either an Oracle or a Microsoft SQL Server database.

Additional information on this research implementation (Wagholikar et al.
2018) and i2b2 can be located at Stanford’s research website (Stanford
Center for Clinical Informatics 2022).

Chapter 5 Review Discussions and Exercises

Answer the following questions:

1. DBMS is an acronym for
a. Database manipulation standards
b. Database management standards
c. Database management system
d. Database manipulation system
2. A flat file database is a
a. Database that only has simple data tables
b. Database with only one table
c. Database that contains records with a large number of fields
d. Database manipulation system
3. An entity relationship diagram is used to display
a. The update schedule for data
b. The flow of data to reports
c. The relationships between tables in a database
d. The number of records in each table
4. A one-to-one (1:1) relationship describes which aspect of the relationship between
two tables?
a. The number of matching fields
b. The cardinality
c. The number of key fields
d. The number of rows in each table

wn

. Patient and Social Security number is an example of what kind of relationship?
al1:l
b. 1:N

<!-- PDF page 118 -->

C.iNeL

d.N-N

6. Which normal form eliminates repeating groups of values?
a. First
b. Second
c. Third
d. Fourth

7. Which of the following attributes are not included in a data dictionary?
a. Valid values
b. Data type
c. Update frequency
d. Size of table

8. Which of the following SQL statements will select all columns and rows from the

table visits?

a. SELECT patient_id FROM visits
b. SELECT * FROM visits WHERE service_date = #1/1/2010#
c. SELECT * FROM visits
d. SELECT account, count(patient_id) FROM visits

9. The field reference cpt.code in a SQL query refers to
a. The database named cpt.code
b. The field code in the table named cpt
c. The field cpt in the table named code
d. The table named code found in the database named cpt

10. Which phase of data modeling includes the selection of the database type?

a. Physical model
b. Logical model

c. Conceptual model
d. Final model

Discussion

11. What are the benefits of utilizing data warehouses and data marts?
12. Advantages of using SQL?

13. What are some type of questions a researcher might be able to answer using STARR
data? Are there any concerns with using this data? If yes, what is one example?

=<=3—_____

45 CFR Parts 160, 162. and 164. HIPAA Transactions and Code Sets, Security Rule,
Privacy Rule, Breach Notification for Unsecured Protected Health Information.
Department of Health and Human Services.

AHIMA. 2017. Pocket Glossary of Health Information Management and
Technology. Sth ed. Chicago: AHIMA Press.

Codd, E. F. 1970. A relational model of data for large shared data banks. Edited by
P. Baxendate. Communications of the ACM 13(6):377-387.

<!-- PDF page 119 -->

Vooling. J.. F. Goyal, L. Myce. L. Nadiec. and s. White. 2Ui+. ftealtn vata Analysis
Toolkit. Chicago: AHIMA.

Groff, J., P. Weinberg. and A. Oppel. 2010. SQL: The Complete Reference. 31d ed. New
York: McGraw-Hill/Osbome.

Kimball, R., and M. Ross. 2013. The Data Warehouse Toolkit: The Definitive Guide
to Dimensional Modeling. 3rd ed. Indianapolis, IN: Wiley.

Microsoft. 2021. “How to convert an Access database to SQL Server.” Microsoft

Support. https:/support.microsoft.com/en-us/office/migrate-an-access-database-to-sql
-server-7bac0438-498a-4f53-b1 7b-cc22fc42c979.

Microsoft. 2022. “Description of database normalization basics.” Microsoft Support. htt
locs.microsoft.com/en-us/office/troubleshoot/access/database-normalization-desc

ription.

Murphy, S., G. Weber, M. Mendis, V. Gainer, H. Chueh, $. Churchill, and I. Kohane.
2010. Serving the enterprise and beyond with Informatics for Integrating Biology and
the Bedside (i2b2). Journal of the American Medical Informatics Association
17(2):124-130.

Smith, B., and W. Ceusters. 2007. Ontology as the Core Discipline of Biomedical
Informatics: Legacies of the Past and Recommendations for the Future Direction of
Research. In Computing, Philosophy, and Cognitive Science—The Nexus and the
Liminal. edited by G-.D. Cmkovic and S. Stuart, 104-122. Cambridge. UK:
Cambridge Scholars Press.

Stanford Center for Clinical Informatics. 2022. Stanford Medicine Research IT
Technology & Digital Solutions. https://clinicalinformatics.stanford.edu/projects/cdw.
html.

Wagholikar, K. B.. P. Dessai, J. Sanz, M. E. Mendis, D. S. Bell, and S. N. Murphy. 2018.
Implementation of Informatics for Integrating Biology and the Bedside (12b2)
platform as Docker containers. BMC Medical Informatics and Decision Making
18(1):66.

ADDITIONAL RESOURCES

Inmon, W. H. 2005. Building the Data Warehouse, 4th ed. New York: Wiley
Publishing.

Knaflic, Cole Nussbaumer, 2019 Storytelling with Data: Let’s Practice, Wiley ISBN-
13: 978-1119621492

:

Knaflic, Cole Nussbaumer, 2015 Storytelling with Data: A Data Visualization Guide for
Business Professionals, Wiley ISBN-13: 978-1119002253

Knowles, Chad.2022 SQL for Data Analytics: perform fast and efficient data nalysis
with the power of SQL, Packt Publishing. ICBN-13-979-8354008353
