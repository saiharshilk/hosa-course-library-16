# Chapter 9: Data Analytics and Machine Learning

Source: https://archive.org/details/introduction-to-health-informatics-third-edition-ahima/page/n233/mode/2up

PDF pages: 201–219 (19). Text recovered by OCR (tesseract) because the PDF's own text layer is scrambled; expect recognition errors.

<!-- PDF page 201 -->

Chapter

Data Analytics and Machine Learning
By Yanshan Wang, PhD, FAMIA, and Sonish Sivarajkumar

Learning Objectives

e Understand data analytics and its subtypes

¢ Use data analytics process to get better insights from healthcare data
« Apply different steps in data analytics process

e Interpret the use of machine learning in data analytics pipeline

e Evaluate the performance of a machine learning model

=<

Accuracy

Area under the curve (AUC)
Classification
Clustering
Confusion matrix
Data analytics

Data lake

Data preprocessing
Data warehouse
Density estimation
Descriptive analytics
Diagnostic analytics
F1-score

False negative (FN)
False positive (FP)
Feature Engineering
K-means clustering

<!-- PDF page 202 -->

POHe al Cot HEIQhVUr

Linear regression model
Logistic regression

Machine learning

Mean absolute error

Mean squared error (MSE)
Naive Bayes

Named entity recognition
Neural networks

Outlier detection

Positive Predictive Value (PPV)
Precision

Predictive analytics
Prescriptive analytics

Principal component analysis (PCA)
R? (R-squared)

Recall

Receiver operating characteristic (ROC)
Regression

Reinforcement learning
Sensitivity

Specificity

Support vector machine (SVM)
Supervised learning

True negative (TN)

True positive (TP)
Unsupervised learning

Introduction to Data Analytics

Data analytics refers to the use of data. information technology (IT), and statistical
analysis to gain better insights into a problem, and thus make better fact-based decisions.
IBM defines data analytics as “the systematic use of data and related business insights
developed through applied analytical disciplines to drive fact-based decision making for
planning, management, measurement, and learning.” In other words, data analytics can be
defined as the process of identifying and communicating important patterns in data.

Recent years have witnessed health care evolving with the adoption of technology. The
data collected digitally from hospitals and healthcare providers has shown the potential to
improve patient care and facilitate better decision-making processes. Together with
patient care, the use of data analytics also allows optimization of the operational
processes of businesses.

Types of Analytics
There are four different types of analytics: descriptive analytics, diagnostic analytics,
predictive analytics. and prescriptive analytics, as described next.

Descriptive analytics is mainly used for reporting by analyzing historical data. This
type of analytics usually helps answer questions, such as “What is happening?” or “What
has happened?” It is useful in understanding more in-depth insights into specific queries
with the data collected from the past. Descriptive analytics can be used to get an

<!-- PDF page 203 -->

ageregate-ievel understanding Of an environment in a Neaitncate Ofgatlization, like Now
many patients were admitted to the hospital. and in which department they were admitted.

Diagnostic analytics is used for diagnosing an event that has already occurred and
finding the reason for the event. In other words, this type of analytics can answer the
question, “Why did this happen?” Diagnostic analytics will be able to find the cause of an
issue based on the collected descriptive data: for instance, what is the cause of death of
many patients in an intensive care unit (ICU)?

Predictive analytics uses statistical models and forecasting techniques to identify
trends, correlation, and causation. Predictive analytics estimates the likelihood of a future
event by using predictive models. It can be used any time you need to know something
about the future: for example, “What will happen?” Predictive analytics can be used to
identify the patients who will likely be readmitted to hospitals in the next 30 days by
analyzing their medical history.

Prescriptive analytics helps to identify the course of action to achieve something by
leveraging optimization and simulation algorithms to advise on possible outcomes.
Prescriptive analytics basically answers the question, “What should we do?” For
example. what is a more cost-effective way to manage patients at high risk for
readmission: at the hospital or at the patient’s home? Predictive analytics recommends
one or more possible courses of action. Due to the complexity of prescriptive analytics, it
has not been widely adopted in routine care. However, prescriptive analytics has become
a hot research topic in health informatics (Davenport 2013).

Steps of Data Analytical Process

The data analytics process starts with collecting the data and moves to performance
evaluation and visualization of the system trained on these data. Figure 9.1 shows the
flowchart of the data analytical process. Each step will be described in detail in the
following sections.

Data Collection

There are numerous sources in the healthcare and biomedical domain that generate
different types of data, such as hospitals, healthcare providers, pharmaceutical companies,
and so forth. Those data could be structured (for example. demographics, diagnosis
codes, medications, and lab tests) or unstructured (for example, clinical notes and
radiology reports). Collecting these structured and unstructured data is the basic step of
the data analytics pipeline. Data lakes and data warehouses are commonly used to store
large amounts of data. A data lake is defined as “a methodology enabled by a massive
data repository based on low-cost technologies that improves the capture, refinement.
archival, and exploration of raw data within an enterprise” (Fang 2015). A data lake is a
large collection of unstructured or structured raw data. This can be thought of as a central
database for storing data of various types and veracities. from multiple sources. The
stored data could be semistructured, unstructured, raw, or unprocessed. A data
warehouse is a repository where the data, which have been processed for a specific
purpose, can be stored. Thus it is a collection of structured and processed data (Fang
2015).

Three major issues can emerge during data collection. The first is missing data. There
are many reasons for missing data that vary substantially across studies and organizations
(Haneuse et al. 2021). For example. if a patient might have dropped out, failed to follow
up, or was unrecorded for measurement during an office visit. The second issue is data
imbalance. Some data classes or categories could have a relatively larger number of
samples, which could be disadvantageous to other classes, leaving some individuals

<!-- PDF page 204 -->

UncGerTepresented in the mocel. ine tire issue 15 Gata Olas. FOr exXailipie, Many Human
research studies are heavily biased toward participants with a Western, educated,
industrialized, rich, democratic (WEIRD) profile, and are thus not representative of the
human population as a whole (Norori et al. 2021).

Data Data Data Data Data
/OUrCE ource ourc! OU rce /OUrCE

y

Data Collection

Data Preprocessing
Exploratory Data
Analysis
a

Feature Engineering «——_-____

a
Statistical Modeling
Machine Learning

a
Optimization

a
Performance
Evaluation

a Sn
Data Visualization
Communication

Figure 9.1. Steps of the data analytical process
» Expand/collapse Extended Description

<!-- PDF page 205 -->

Preprocessing

Data preprocessing refers to the transformation of incomplete. inconsistent, and
imbalanced data into a usable form. This process includes a series of techniques that
manipulate raw and noisy data.

Data Cleaning

The raw data in the database might include erroneous or irrelevant components that need
to be cleaned. Data cleaning is the process of preparing raw data for analysis by removing
these data errors. The data errors might be detected as an inconsistent or missing reading
in a series of measurements. For example, inconsistent measurements on a machine-
generated data could be the result of a damaged sensor. Data cleaning includes removing
unnecessary data or outliers, removing duplicates, and so on (Garcia et al. 2015). The
data can be duplicated due to human error and improper data management. The
demographic record of a readmitted patient might be entered twice in the hospital
database, for example. resulting in a duplicate record. A domain expert can determine
whether the data are necessary or not. Statistical measurements like standard deviation
can also be used to identify outliers.

Missing Data Handling and Imputation

The raw data may have missing values, a common problem in almost all data analytics
projects. The missing data can be a source of data imbalance and data bias in a data set.
Therefore. it is critical to handle the missing data. Deletion, mean substitution, and
regression imputation are commonly used to handle missing values. For deletion, one can
simply delete the data points that have the missing values. However, this could result in
the loss of data, which is critical when the data set is small. In mean substitution, the
mean values of a variable are used in place of the missing values in that variable. This
method assumes that the mean is a realistic estimate for a randomly selected observation
from a normal distribution. However, mean substitution may result in an inconsistent bias
when missing values are not strictly random, especially when there is a large disparity in
the number of missing values for the different variables. Regression imputation is a
comprehensive technique that replaces the missing values with a probable value.
estimated by statistical regression techniques using existing values (Garcia et al. 2015).

Data Normalization

Features are the variables or attributes in a data set. A data set might have features like
age. height, weight, and so on. Different features in a data set might have different scales.
For instance, height could be expressed in feet, and weight could be expressed in
kilograms. Let's assume that a patient has a height of 6 feet and a weight of 60 kilograms.
Computing systems understand these as numerals 6 and 60, which means that the
attribute “weight” may have a higher influence on the statistical model. To avoid this, we
usually use statistical data transformation or data normalization methods to transform
features to a similar scale (for instance, 0-1). thus reducing the data inconsistency and
bias between the attributes.

Feature Engineering

The performance of a predictive model is influenced by the model. the available data, and
the features. Feature engineering is the process of selecting. manipulating. and
transforming raw data into features that can be used in the next phases of the data
analytics process (Zheng and Casari 2018). These features will directly influence the
performance of the predictive models. The better the relevant features that we prepare and
select, the better the results we can achieve. Machine learning methods are sensitive to

<!-- PDF page 206 -->

Mme dimensionaity Of te Gata We use. ine question We are acdcressing Mere 1S Us. 1s there
a lower dimensional representation of the data that effectively captures its characteristics?

Consider the mortality rate prediction of neighborhood-based morphological and
clinical data for the residents of the neighborhood. The numerical features like age.
height, weight, and average blood pressure can be used to measure the perceived survival
rate of the residents. You could think of this apparent survival rate as the result of a kind
of feature engineering.

For a feature to be useful, it must have a relationship to the target that your model is
able to learn. Linear models, for instance, are only able to learn linear relationships.
Therefore, when using a linear model, the goal of feature engineering is to transform the
features to make their relationship to the target linear.

The key idea here is that a transformation you apply to a feature becomes in essence a
part of the model itself. For example. if you are trying to predict the survival rate of an
individual from his body mass index (BMI), fitting a linear model directly to the BMI
could give poor results if the relationship is not linear.

Clustering

The purpose of clustering is to learn some properties of the data, thus exploring their
underlying features. Clustering groups the data together based on how similar the points
are to each other. A clustering algorithm can categorize the patients with similar
morphological features. Studies have proved that data clustering can be used as a way of
extracting new features and can improve the quality of machine learning models
(Goodfellow et al. 2016).

Clustering

e * Cluster 1
10.0 © Cluster 2

75

-7.5

-10.0

-10 5 0 5 10
PCA 1

Figure 9.2. Clustering
» Expand/collapse Extended Description

<!-- PDF page 207 -->

if ciustering. Wile Gala are Cistibutec into Gilterent sroups such Mlat Cala points similar
to each other are in the same group (see figure 9.2). In the context of feature engineering.
we could attempt to discover groups of patients representing a disease condition, for
instance, or geographic areas that share similar social determinants of health like
economic status. Different clustering algorithms include K-means clustering. probabilistic
(soft) clustering. and hierarchical (agglomerative) clustering. Details of clustering are
described in later sections.

Principal Component Analysis

Principal component analysis (PCA) is another commonly used feature extraction
method (Goodfellow et al. 2016). PCA projects the high-dimensional input data into
lower-dimensional data by combining features. The data set thus gets smaller, with fewer
important features. Just like clustering is a grouping of the data set based on distance or
proximity, you could think of PCA as a partitioning of the variation in the data. It
combines highly correlated variables together to form a smaller data set. In other words,
PCA extracts the principal components of a data set to represent the most information in
the original data.

Check Your Understanding 9.1

Match the terms with the appropriate descriptions
a. Descriptive analytics
b. Diagnostic analytics
c. Predictive analytics
d. Prescriptive analytics
1 How should we take action?
2. Where are we going and when?
3 Why have we seen the past results?
4. What have we done in the past?
Indicate whether each of the following is true or false.
5. The purpose of data preprocessing is to clean, correct, remove, and reduce data.
6. Clustering can be considered a data cleaning process.
7. Data normalization brings all the features of a data set to a common scale.
8. PCA can be used to group together patients with similar phenotypes.
Answer the following questions.
9. Which of the following processes involves grouping together similar data points that
are positioned or occurring closely together?
a. Data collection
b. Data analytics
c. Clustering
d. Principal component analysis (PCA)

10. Which technique is used for reducing the dimensionality of large data sets by
splitting a large collection of variables into a smaller one that still retains most of the
information in the large set?

a. Data collection

b. Data analytics

c. Clustering

d. Principal component analysis (PCA)

<!-- PDF page 208 -->

ii. data sets With multipie features Naving Values on Cilterent scales CouIG ieac tO 4 poor
data analytics system as it gets biased toward features with values on a larger scale.
Which of the following processing steps involves bringing all the features to a
common scale?

a. Data collection

b. Data normalization
c. Data cleaning

d. Data warehousing

Model Training: Machine Learning

Machine learning (ML) is a subset of Artificial Intelligence(AI) technology in which
algorithms scan vast data sets to detect patterns, learn from them, and do daily jobs that
humans do effortlessly. The broad availability of powerful technology and cloud
computing has increased the acceptance of machine learning in various areas of human
life, including the healthcare industry.

Due to the vast amount of data collected for patients and providers, machine learning
algorithms in healthcare have a great potential to assist or automate routine tasks in
healthcare domain. Consequently, the healthcare industry has already adopted many
machine learning-based applications, including advanced patient management and
clinical decision support systems.

Traditional computer systems produce output from a set of rules specified by the user.
Machine learning is a technology whereby computers are trained to make decisions or
predictions based on given data. Computers learn pattems in the data to make informed
decisions in the future, as demonstrated in figure 9.3.

Traditional Machine
system learning
Data Data —>}
Computer Output Computer Rules
Rules Output ——>}

Figure 9.3. Traditional system versus machine learning
> Expand/collapse Extended Description

Types of Learning
Based on the type of the data and learning methodology. machine learning is classified
into three separate categories:

¢ Supervised learning
© Unsupervised learning
¢ Reinforcement learning

Supervised Learning

Supervised learning takes the data as pairs (input, output) and learns a mapping function
that could calculate the output, sometimes also called the response or target, from the
input. In supervised learning, we train the model using labeled data that have been tagged
with one or more truth labels by humans. Once the supervised model is trained on the
labeled data, it returns the correct outcome when we pass the new unlabeled input data.

<!-- PDF page 209 -->

for instance, We Wain 4 mocel Siving Oivil as ie input ane the Neath status as tie iabel.
Once the model has learned the patterns, the model can predict the health status of a
patient given his or her BMI (Bas, tanlar and Ozuysal 2014: Goodfellow et al. 2016).

Supervised learning can be further classified into two broad categories of algorithms.
Regression is used when the target variable is numerical, such as income. age. and so
forth. A regression model seeks the mathematical relationship between two or more
numerical variables. For example. linear regression can be used to predict the total deaths
in a locality given the number of patients infected with COVID-19. The most common
regression model is a linear regression model, which fits the training as close to the line
as possible. The line is then used to predict the target for unseen data. See figure 9.4 for
an example of a linear regression model.

Linear regression

* train
—* prediction
400
o
2 300
$
3
2
& 200
3
&
100
0
) 20 20 60 80 100 120
Feature

Figure 9.4. Linear regression
> Expand/collapse Extended Description

Classification is used when the target is nominal or categorical. such as cancer versus
no cancer or healthy versus diseased. Unlike regression where predictions are modelled
as continuous valued functions. classification predicts categorical labels. Another
example of classification might include normal, mild, moderate, and severe conditions.

The following are five classification algorithms:

« Support vector machines (SVMs) separate the attribute spaces into hyperplanes and
determine the best coefficients for the separation of the data. These can be used for
classification and regression.

« Logistic regression is used for classification, usually with a binary outcome such as
alive (1) or dead (0). The outcome is reported as odds ratios. so the higher the odds
the more likely a predictor (independent variable) will predict an outcome
(dependent variable).

e Neural networks are organized like human neurons. but this approach is more
empirical and more difficult to explain and confirm.

e Naive Bayes uses the Bayes theorem to predict future probability, based on known
prevalence. This algorithm is considered naive because it assumes each variable is
independent, which is not always the case.

<!-- PDF page 210 -->

° Sj earest nerendvor Works OY 100KINg for Nearest Meignoors wUsillg several
methods, including Euclidean distance.

Supervised learning has been employed in a wide range of applications. Early detection
of diseases using classification algorithms has helped to reduce the number of
readmissions in hospitals and clinics. Pattern or future case prediction is another common
application of supervised learning. We apply the rule or the pattern learned from the
training data set to forecast the output for future inputs. This could be used, for example.
to predict the demand for a drug in a geographic location based on the number of people
in different age groups and their health status. Supervised leaming is widely used in
knowledge extraction as well. This includes text classification or text extraction from
large clinical data sets. Named entity recognition is another common application in
which we identify different entities from a sentence, like names, locations, and addresses.
A simple example, NER may recognize the word “Alzheimers” in a document and apply
the label “disease” to it. Another application of supervised learning is in outlier detection.
where we detect anomalies in a data set, as in spam detection in emails. Patient
management and alerting systems use outlier detection methods to alert in case of
abnormal patient state.

Unsupervised Learning

Unsupervised learning refers to the use of algorithms to identify patterns from unlabeled
data. The unsupervised learning model groups input data into clusters based on their
common characteristics. Patient segmentation is a simple use case of unsupervised
learning in healthcare. In this application, patients can be categorized based on their age
groups or disease.

e *
°
2H | .
1
e
A
So
a
-1
.
-2 *e
5
.
3 2 #-1 «0 1 2 3
PC1

Figure 9.5. K-means clustering
» Expand/collapse Extended Description

<!-- PDF page 211 -->

ifere are two common forms Of Unsupervised learmming. ine first form 1s Ciusterine.
where we group together similar examples. for example, patient cases with common
disease conditions. The second unsupervised learning method is density estimation. In
density estimation, we probabilistically model the population of samples in a continuous
density field. We estimate the probability density of a point in the two-dimensional space
(for example. bin selection to fit a histogram on a probability distribution curve ).

K-means clustering is an unsupervised learning algorithm. In this centroid-based or
distance-based technique, the distances between points are calculated from a randomly
assigned centroid. Each cluster in K-means is paired with a centroid. The centroids are
moved based on the least within-cluster sum of distances. An example is displayed in
figure 9.5.

Reinforcement Learning

Input
—— Learner

Reinforcement

Figure 9.6. Reinforcement learning
> Expand/collapse Extended Description

There are other forms of learning apart from supervised, unsupervised, and
reinforcement learning. These include advanced AI techniques like active learning.
transfer learning, deep learning, and more.

Case Study: Disease Prediction

Accurate analysis and detection of diseases are important to identify patients
who are at risk of a disease. This also facilitates preventive care and better
treatment of the disease condition. Data analytics proves to be effective in
assisting with decision-making and prediction from the large quantity of data
produced by the healthcare industry. Developing a medical diagnosis system
based on advanced data analytics and machine learning algorithms can help
in predictive diagnosis of the illness. This case study describes how machine
learning algorithms are used to identify patients with rare diseases.

Rare diseases often go undiagnosed, as they are too infrequent and found
in an extremely low number of people. Acute hepatic porphyria (AHP) is one
such rare disease, which causes life-threatening attacks in patients. This is a
genetic disease, with 1 in 100,000 people with the gene mutation exhibiting
signs and symptoms of the disorder. Hence, it is difficult for doctors to predict
who will develop AHP in a given population.

Researchers from Oregon Health and Science University trained a machine
learning model on 205,571 records in their medical system. They

<!-- PDF page 212 -->

MACHUNeU 22 Paes WIT SYS UL AATF. PHUSe Palicins COUIU Uli! OG
clinically tested to find any occurrence of AHP.

This case study clearly describes how machine learning approaches can
be used to detect an affected patient in a large population. Because testing
for rare diseases is often expensive, predictive diagnosis helps to filter
potential patients and provide preventive treatments to them.

(Source: Hersh et al. 2022)

Check Your Understanding 9.2

Match the terms with the appropriate descriptions
a. Supervised leaming
b. Unsupervised learning
c. Reinforcement learning

1. is a type of machine learning where the system is trained with unlabelled data.

2. Predicting the amount of rainfall in a region based on various cues is a
problem.

3. is a type of machine learning that learns by interacting with its environment.
The agent receives rewards by performing correctly and penalties for performing
incorrectly.

Indicate whether the following statements are true or false.
4. Unsupervised learning requires target labels in the data set.

5. K-means clustering can be used for classifying case and control groups.
6. Text classification is a supervised learning task, given the labels.

7. Regression can be used for forecasting drug demand in a geographic location.
Indicate which type of method (r = regression; c = classification, 1 = clustering) the

following algorithms fall under
8.__— Logistic regression
9.___s-K-means clustering
10._____—sLinear regression

Answer the following questions.
11. Which of the following statements is true about machine learning?
a. Machine learning extracts patterns in the raw data.
b. Machine learning allows systems to leam from experience, without being
explicitly programmed.
c. Machine learning reduces human intervention on certain tasks.
d. All of the above.
12. What are the two types of supervised leaming?
a. Classification
b. Clustering
c. Regression
d. Progression
13. Which algorithms can be used both as an unsupervised learning algorithm and a
feature reduction method?
a. Regression
b. Classification
c. Clustering

<!-- PDF page 213 -->

G. Principal component analysis (rusi)

Performance Evaluation

Once a machine learning model is trained, the next step is the evaluation of the trained
model. To evaluate the performance of the model, we divide the input data into training
and testing data. This splitting of the data set is illustrated in figure 9.7. The training data
contain samples of the input data, which are initially used to train the machine leamming
model, whereas the testing data are used to evaluate the model. The result of the
performance evaluation of the machine learning model could be an evaluation score or a
confusion matrix, which is explained later in this chapter. Sometimes, during training,
validation data are also used to tune many parameters of the machine learning model, but
this is not common in healthcare data analytics (Jiao and Du 2016).

| Dataset

Training set ] [ Testing set

Model Training Trained Model

Evaluation
score

Figure 9.7. Data set splitting
» Expand/collapse Extended Description

Regression Model Evaluation

R? (R-squared) is a common measure to determine how close the fit to the observed
values is. R? is the ratio of the sum of squares regression (SSpasression) and the sum of
squares total (SSz,,,)). Sum of squares regression (SSpesression) Tepresents the total
variation of all the predicted values found on the regression line or plane from the mean
value of all the values of response variables. R? determines how close the data fit the
regression line with a range of 0 to 1. The closer the value is to 1, the better the fit.

<!-- PDF page 214 -->

— 2a iM)
vi

Here, j is the predicted value, and y is actual value of the variable. represents the mean
value of the variable.

Mean squared error (MSE) can be used to represent the cost associated with the
prediction. This measures difference between the true value and the predicted value.
When the linear regression model is trained using training data, the model with the lowest
MSE value is selected as the best model. MSE is always positive. A perfect regression
model will have zero MSE. A value closer to zero will represent better quality of the
regression model.

SS Regression __
R?=1- je = 1

MSE = +3.) (vi- i)

Mean absolute error (MAE) is similar to MSE. However, MAE takes the absolute
value of the sum of errors, rather than its squared sum, as in MSE. It is a more direct
representation of the regression error. Whereas MAE handles all errors equally, MSE
squares high prediction errors and applies a bigger penalty.

-~15yY 4
MAE= +5 S a lus — vil
Classification Model Evaluation

Confusion Matrix

A classification model categorizes an input correctly or incorrectly. Every instance will
have a ground-truth class (also called the gold standard class) and a predicted class (class
predicted by the classification model). The ground truth is the true label of the data,
whereas the predicted class is the output given by the machine learning system. These can
be either positive or negative. There are four possibilities for every instance: true positive,
true negative, false positive, and false negative.

A true positive (TP) is a case where the ground truth and the predicted label are of the
positive class. When the model correctly classifies the presence of a disease, this is a true
positive. A true negative (TN) is a case where the ground truth and the predicted label
are negative, such as when the model correctly classifies the absence of disease. A false
positive (FP) is a case when a model predicted a positive class, despite the fact that it was
a negative class. This is the case when the classification model wrongly predicts a disease
in a healthy patient. A false negative (FN) occurs when the model is a negative class,
despite the fact that the ground truth is a positive class. For instance, it is a false negative
if a test cannot diagnose a disease in a patient, which can be detrimental.

The confusion matrix is a table that visualizes the performance of classification
models by showing the proportion of TPs, TNs, FPs, and FNs, as shown in figure 9.8.
Evaluation metrics like precision, recall, accuracy, and Fl-score can be easily obtained
from a confusion matrix.

Accuracy
A general notion is that accuracy of a model can be used to evaluate the performance of a
machine learning model, but accuracy can be misleading in many cases. For instance, in
fraud detection or disease classification, a 90 percent accuracy may seem positive, but it
might not consider the proportion of false positives or false negatives.

Accuracy can be formulated as follows:

<!-- PDF page 215 -->

Accuracy =

TruePositive+TrueN egative

‘alse Positive+FalseNegative
ACTUAL CLASS
Positive Negative
a
< Positive True Positives False Positives
rs) (TP) (FP)
:
a
Ww Negative False Negatives True Negatives
sa (FN) (TN)

Figure 9.8. Confusion matrix
» Expand/collapse Extended Description

Let us consider a disease classification system being evaluated on 100 people, out of
whom 98 are healthy and 2 are infected with the disease. The system might classify all
100 people as healthy, which gives an accuracy of 98 percent. Classifying the two
infected patients, though, is the key task of the system. Hence, high accuracy alone does
not mean a good system.

Precision
Precision or positive predictive value (PPV) is another evaluation metric for
classification models. Mathematically. it can be written as:

TruePositive

Precision = FrcPositive False Positive

We use precision if the number of false positives is crucial. Consider a situation where
a drug or therapy is administered to patients. It is essential to avoid usage of the drug by
people who do not have that disease, meaning we need to avoid predicting a positive
(predicting a disease) for a negative case (no disease). Because we want to avoid FP
errors, we must have very high precision. Precision is the evaluation measure to be used
to analyse the performance of the classification model in this scenario.

Recall
Recall is another evaluation measure for classification models. Recall is also known as

sensitivity or true positive rate and is defined as follows:

1 — ———_TruePositive __
= TruePositive+FalseNegative

Recal

Recall is used when false negatives are critical to the application. It could be the best
evaluation measure to analyze the performance of a classification model when false
negatives are to be avoided. For instance, we need to avoid the situation when a patient is
classified into a no-disease category in a disease detection model.

<!-- PDF page 216 -->

Specificity is another common performance evaluation measure used for classification
models. It is formulated as:

TrueNegative
True Negative+ False Positive

Specificity =

Specificity or true negative rate gives the performance of the machine learning system in
predicting the negative class. In other words, when the value of specificity is high, it
means that the system is good at predicting actual negative instances in the data set. In the
application of detecting spam emails, high specificity means the system is good at
correctly predicting spam emails correctly.

F1-Score

Fl-score combines both precision and recall. This could be done by taking the mean of
precision and recall. The harmonic mean is calculated as the number of
values (N) divided by the sum of the reciprocal of the values.

N
N

HarmonicMean = Teitie2t a

If there are just two values (x1 and 22), a simplified calculation of the harmonic mean
can be calculated as:

2erlexr2

HarmonicMean = "5

As a harmonic mean penalizes extreme values. the Fl-score uses a harmonic mean
instead of averaging both values. In situations where precision is 1 and recall is 0, the
harmonic mean is 0. If we were to use an average of both values, though, it would be 0.5,
which is not suitable for a classifier model with high precision and low recall.

Mathematically, F1l-score can be formulated as:

2-TruePositive
2-TruePositive+FalsePositive+FalseNegative

Flscore =

This can also be written as:

Flscore = 2btecisionsrecall

precision+recall

<!-- PDF page 217 -->

PRE OE SE Tg Ne HS US

1.04 ——
0.8+
0.6-
z
2
2
a
Cc
a
0.45
0.24
ao) ©
0.0 0.2 0.4 0.6 0.8 1.0
1-Specificity

Figure 9.9. ROC curve
» Expand/collapse Extended Description

Area under the curve (AUC)

A receiver operating characteristic (ROC) curve can be used to evaluate the
performance of a classifier. It is a plot where (1 — specificity) is plotted on the z-axis and
sensitivity is plotted on the yaxis. ROC curve, as shown in figure 9.9. is used to
understand how well the classifier can separate positive and negative examples and to
identify the best threshold for separating them.

Area under the curve (AUC) or area under the recetver operating characteristic curve
(AUROC) is the area under the ROC curve. AUC is commonly used to compare the
classification performance of multiple classifiers. An AUC score of 1 is the ideal
classifier.

Thus, data analytics has enabled the analysis of large amounts of healthcare data from
thousands of patients and healthcare providers. Recent years have witnessed a change in
treatment models. with more access to data. Like any other sector, the healthcare industry
is undergoing a transformation. New applications have developed, which include:

¢ Operational improvements like increasing the efficiency of hospital staffs by
predicting the inflow and outflow of patients

e Instant patient care, including real-time alerting of patients

<!-- PDF page 218 -->

© rrecictive Giaenostics, OF Using afalytics tO predict the likelnooc OF 4 patient
developing certain medical conditions.

Data analytics and machine leaming has been widely adopted in healthcare domain but
it has the potential to do much more. The applications of data analytics and machine
learning in healthcare have the potential to improve patient care, enhance clinical
outcomes, and optimize health business management. Analytics and machine leaming
may perform regular activities such as patient record management, claims processing. and
clinical recording. The primary goal is to eliminate human labor in administrative,
regulatory, and management tasks that can be performed more efficiently by machines.

Data analytics and machine learning has a lot of potential in the healthcare field. but it
also comes with some challenges, such as the unavailability good quality data, building
user-friendly analytic systems for non-technical users like clinicians, and data security.
There are also some ethical concerns, such as the privacy and security of patient data and
its accountability. Even though there are some problems with ML in healthcare, the
benefits far outweigh the problems.

Chapter 9 Review Exercises

Match the evaluation metric with its description.

a. The average of the difference between the ground truth and the predicted values

b. The average of the squared difference between the target value and the value
predicted by the regression model

c. An indicator of the model’s performance when all classes are equally important,
measured as the proportion of correctly predicted events to all predicted events

d. The ratio of positive samples that were correctly classified to all samples that
were classified as positive (either correctly or incorrectly); measures how well
the model classifies a sample as positive

1.____ Mean squared error (MSE)
2.____ Mean absolute error (MAE)
3._ Ss Accuracy

4.___ Precision

Indicate whether each of the following is true or false.
5. Prescriptive analytics makes predictions about future outcomes using historical data
6. Data normalization is a step in data preprocessing.
7. Regression and classification are the two types of machine learning.
8. A data set is split into training and testing data to clean the data set.
9. Accuracy is a good test.
10. The AUROC score is not a good metric to compare the performance of classifiers.
11. Machine learning algorithms are usually trained on a data set called the training data
set and tested on a data set called the transfer data set.
12. Logistic regression is a classification algorithm.
13. Precision, recall, and Fl-score can be used as performance metrics for a regression
problem.
14. Both supervised and unsupervised learning require at least one feature or attribute for
training the algorithm.
Discussion

15. Describe four types of analytics, with one of their applications.

<!-- PDF page 219 -->

40. FioW Can you Nancie missing Cala if a Gata set

17. What is principal component analysis (PCA)? When do you use it?

18. Compare and contrast supervised and unsupervised learning.

19. Describe an appropriate performance metric for each of the following:
a. Regression

b. Classification
c. Clustering

=<=3—___—

Bas, tanlar, Y., and M. Ozuysal. 2014. Introduction to Machine Learning. Chapter 7 in
miRNomics: MicroRNA Biology and Computational Analysis, ed. M. Yousef and J.
Allmer, 105-128. New York: Humana.

Bus, oniu, L.. R. BabuSka, and B. de Schutter. 2010. Multi-Agent Reinforcement
Learning: An Overview. Chapter 7 in Innovations in Multi-Agent Systems and
Applications 1, ed. D. Srinivasan and L. C. Jain, 183-221. New York: Springer.

Davenport, T. H. 2013. Analytics 3.0. Harvard Business Review 91(12):64-72.

Fang, H. 2015. Managing Data Lakes in Big Data Era: What's a Data Lake and Why Has
It Became Popular in Data Management Ecosystem. In 2015 IEEE International
Conference on Cyber Technology in Automation, Control, and Intelligent Systems
(CYBER). 820-824. New York: IEEE.

Garcia, S., J. Luengo, and F. Herrera. 2015. Data Preprocessing in Data Mining. New
York: Springer.

Goodfellow, I., Y. Bengio, and A. Courville. 2016. Deep Learning. Cambrideg. MA:
MIT Press.

Haneuse, S., D. Arterburn, and M. J. Daniels. 2021. Assessing missing data assumptions
in EHR-based studies: A complex and underappreciated task. JAMA Network Open
4(2):e210184.

Hersh, W. R., A. M. Cohen, M. M. Nguyen, K. L. Bensching, and T. G. Deloughery.
2022. Clinical study applying machine learning to detect a rare disease: Results and
lessons learned. JAMIA Open 5(2):00ac053.

Jiao, Y., and P. Du. 2016. Performance measures in evaluating machine learning based
bioinformatics predictors for classifications. Quantitative Biology 4(4):320-330.

Norori, N., Q. Hu, F. M. Aellen, F. D. Faraci, and A. Tzovara. 2021. Addressing bias in
big data and AI for health care: A call for open science. Patterns 2(10):100347.

Zheng, A.. and A. Casari. 2018. Feature Engineering for Machine Learning:
Principles and Techniques for Data Scientists. Sebastopol, CA: O’Reilly Media.
