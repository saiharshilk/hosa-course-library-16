# Chapter 20: Computer Forensics

Source: https://drive.google.com/file/d/1kWr4ZuWVNPSUIoX9XXyv_QmEa5JGz0SV/view?usp=drive_link

PDF pages: 327–338 (12 pages)

## Computer Forensics 

#### 20.1 ANEW TYPE OF EVIDENCE 

We have seen many examples of how computers are applied in forensic science, such as in crime scene scanning (Chapter 3) and accident reconstruction. In this chapter, we discuss examples of a relatively new discipline in which forensic science is applied to computers and digital evidence. One of the unique features of digital evidence compared with physical evidence is the ability to make copies, but that introduces a new set of issues that must be addressed. Digital evidence is a term that covers a wide range of information stored electronically, such as digital images, videos, audio recordings, digital files, and software that is found on devices such as computers, mobile phones, and smart devices that can store and recording data, like smart watches. The advent of the Internet of things (lol) continues to expand the range of devices that can become or contain evidence. Examples of an IoT device are home assistant systems, refrigerators that keep track of inventory, and even lamps that turn on with a voice command; what these devices have in common is the ability to send and receive data through the Internet. 

As with all evidence, it is critical to collect, protect, and preserve the digital evidence in its original condition. If the data is within a device, that can be transported to a laboratory. However, often the device is not the critical evidence; rather, it is the data encoded within it. In a computer, it is usually the hard drive (physical evidence) that contains the digital evidence. That drive must be maintained and protected, but the data it contains can be copied and evaluated. As another example, consider a digital image taken on your phone. You might download that image to your computer and then utilize software such as Adobe Photoshop® to adjust color and add effects. If this image were to become evidence, it would be critical to either find the original file or have a record of how it was changed. Many modern software packages keep such a record. Thus, just as the integrity of physical evidence is documented and ensured by a chain of custody document, so also must digital evidence be. If a copy is made for study, that copy must be identical to the original or traceable directly back to it. The ability to copy digital evidence is unique; you can't “copy” a postmortem blood sample. The key is to ensure that the copy is exact. We discuss this in detail in a later section. 

305 

306 20.2 Cybercrime 



<!-- Start of picture text -->
Magnetic<br>Memory  cards<br>|}<br><!-- End of picture text -->



<!-- Start of picture text -->
a<br>Video  tape<br>CDs  and  DVDs<br><!-- End of picture text -->



<!-- Start of picture text -->
Film<br><!-- End of picture text -->

FIGURE 20.1 Types of media on which information and evidence might be stored. 

Digital evidence can be stored or recorded on or in several types of media (Figure 20.1), some of which you have probably never seen or heard of. Magnetic tape was one of the earliest forms of storage, as was film used in cameras and still used for some movies. Memory keys and cards are likely familiar to you, but floppy disks many not be. The form of the media matters because not all electronic evidence is stored on hard drives or newer types of media. For example, a cold case from the 1990s might have digital evidence stored on floppy disks (Figure 20.1); thus, a laboratory would need access to a device capable of reading these disks and making copies of the data. 

##### BTK KILLER AND DIGITAL EVIDENCE 

A notorious serial killer of the late 20th century was known as “BTK” (bind-torture-kill) for the method he used in his murders. His first known killings were in 1974, a family of four in Wichita, Kansas. In subsequent years, six additional killings were assumed to have been committed by the same person. By 1991, the murders appeared to stop, and little progress was made in the investigation. In 2004, the police and media outlets began receiving communications from someone claiming to be BTK; in one envelope, the killer included evidence from one of the killings that confirmed that BTK was the source. Police continued to correspond with the individual in hopes of finding him. The sender asked police if he could be traced if he sent data to them on a floppy disk (Figure 20.1); the police intimated that they could not trace him. Incredibly, the killer sent a floppy disk to a local media source. This digital evidence broke the case open. When investigators studied information about where the digital contents had been created, they learned that the file had been saved by “Dennis” and that the disk had been used at a local church and library. The police quickly identified Rader as a suspect and located his home. However, before arresting him, they performed a DNA test on samples obtained from Rader’s daughter during a routine medical examination. The results were compared to case samples, and it was clear that she was the daughter of BTK and that the killer was Dennis Rader. He was arrested in 2005 and convicted of 10 murder counts. 

### 20.2 CYBERCRIME 

Computers and related devices can be ancillary to a crime or the means by which a crime is committed. For example, a cell phone could be useful for tracking a suspect’s movements during a period of time by determining which cell phone towers the phone contacted. The phone was not 

Chapter 20 —- Computer Forensics 307 

is borderless, which means that many law enforcement agencies across different locations and used to commit a crime, but it plays a role in the investigation; therefore, it is ancillary. However, puters and over the Internet. These are classified as cybercrime. A perpetrator still commits a crime, but the technology is the means by which the crime is committed. As an example, if someone breaks into your online bank account and empties it, the crime is just as much as a theft as would be robbing a bank in person, but the former is a cybercrime. One of the most difficult aspects of cybercrimes is that the perpetrator does not have to ever come into direct contact with the victim or victims of the crime. The victim and perpetrator often live in different countries with different law enforcement and justice systems and will never come face-to-face. Cybercime countries can be involved. As such, solving cybercrimes and bringing justice to the perpetrator can be more challenging than noncybercrimes (which are difficult enough already). Two example categories of cybercrime are briefly discussed in the following sections, but the types of cybercrime expand as fast as the technology behind it. computers and the Internet have evolved to the point that crimes can be committed using com- 

###### 20.2.1 HACKING, SECURITY BREACHES, AND EXTORTION 

The term hacking can be used to describe some of these crimes, particularly when the perpetrator breaks into a secure or private computer or network to commit a crime. This is a form of trespassing, and it is often the first step in perpetrating much more serious crimes. Currently, two of the most common types of cybercrimes are theft of personal data and extortion. The first step in both instances is installation of malicious software that will be activated to commit the crime. Such software can be referred to as a virus or worm, or generically as malware (malicious software). The differences between these types of software are not critical for our discussion. There are numerous ways for malware to be installed on a computer, including methods that do not require the user to do anything. Another way is through phishing (pronounced fishing), in which a target is sent an email or text that appears to come from a legitimate source, such as a company or someone that they know or someone in their work organization. If the victim opens the email and follows embedded links, this provides the hacker with a way into the person’s computer, where data such as passwords, bank account information, social security numbers, credit card data, and medical data can be copied and stolen. This data may be used to make fraudulent purchases, get loans, or steal money; this is called identify theft. Alternatively, the stolen data can be collated with others and sold to other criminals. The theft from the computer may never be detected, and it is only after the data is gone and has been used illegally that the person becomes aware of the theft. Identity theft is currently one of the most common types of cybercrime. Data can also be stolen from large companies and used for criminal purposes. In 2017, the credit bureau Equifax and Yahoo were breached; the retail store chain Target was hacked in 2013, Sony in 2015, and the Office of Personnel Management of the U.S. federal government in 2015. As a result, millions of people had critical personal data stolen. Extortion via computers is typically carried out using malware called ransomeware. Once the software gets into the target system, it locks the user out and threatens to permanently delete all the files unless the user pays a ransom, often using an untraceble form of payment. Ransomware can hit individual computers or large networked systems, including healthcare facilities. From January 2017 to February 2018 (latest available), more than 300 cases of data breaches were reported for healthcare systems in the United States as reported by the Department of Health and Human Services. The number of attacks are likely underreported, and it is unknown how many victims pay the ransom. 

20.2.2 PIRACY On the Internet, piracy refers to the theft of creative works, such as books, music, and movies. These works are referred to as intellectual property, and in these types of crimes, the property is stored in digital format. Prior to widespread use of computers, these works were physical things, like books, paintings, records, or movies on film, and stealing them required a physical act of 

308 20.3 Procedures for Digital Evidence and Storage Devices 

theft. The ability to copy files has changed the nature of the crime and made it a greater problem. Certainly books or film could be stolen, but making copies was not easy, which discouraged the crime. However, now intellectual property is easily copied and thus easily stolen. Adding to the problem is the widespread perception that content on the Internet should be “free,” and as a result, a significant number of people do not consider taking intellectual property to be a crime. The way someone is paid for intellectual property is different than a direct payment for service. If you venture to a fast-food place for lunch, you pay cash (or the equivalent) for the food. The same holds true for purchasing gas or buying something at the grocery store. You are purchasing physical things. Now consider writing and performing music that is digitally recorded in a studio. If you like the song and purchase it on a platform such as iTunes®, the artist receives a small percentage of what you pay; this is called a royalty. Royalties are paid to artists, actors, writers, and people who hold patents and is the means by which they receive payment for service. When works are obtained without payment, there is no royalty and no payment for services to the person who created it. 

One of the milestones in the history of digital piracy was the development of a method of storing large files such as movies, videos, and music in a compact digital format. Ideas for this began taking shape in the early 1980s, and by 1988, the International Organization for Standardization joined the call for developing a standard digital file format. By 1995, the format that is now known as MP3 was available, and it is still widely used for music. Having the format allowed for the creation of music CDs and players such as the iPod®, and now directly on cell phones. Unfortunately, having a standard format that created compact files also made it easier to share and ultimately steal music. 

The best-known entity of that era (late 1990s) was a service called Napster, which used a protocol called peer-to-peer (P2P), a file-sharing protocol. With P2P, the connection between computers does not go through a central website or service but links users directly. As a result, detecting the trafficking of the files became much more difficult. The controversy over Napster and similar services drove legislation and discussions between content creators and users that eventually led to the demise of Napster and the current model of content purchasing and sharing. However, from the forensic and law enforcement point of view, P2P protocols became an important factor for investigation. Using P2P requires an Internet connection, but it bypasses centralized websites and servers; this can make detection and tracking more challenging for forensic investigators. 

##### MOST PIRATED MOVIES 



<!-- Start of picture text -->
2017  2016<br>Thor:  Ragnarok  Deadpool<br>The  Shape  of  Water  Batman  vs.  Superman<br>Jumanji:  Welcome  to  the Jungle  Captain  America:  Civil  War<br>Bright  Star  Wars:  The  Force  Awakens<br>Blade  Runner  2049  X-Men  Apocalypse<br>Murder  on  the  Orient  Express  Warcraft<br>Downsizing  Independence  Day: Resurgence<br>Geostorm  Suicide  Squad<br>Justice  League  Finding  Dory<br>Coco  The Revenant<br><!-- End of picture text -->

### 20.3 PROCEDURES FOR DIGITAL EVIDENCE AND STORAGE DEVICES 

The steps taken with digital evidence mimic those taken with physical evidence, and often, both physical and digital evidence exist at a crime scene. The first step for the first responder is to recognize that an object contains potential evidence. Common examples of this type of evidence 

309 

Chapter 20 - Computer Forensics 

XDSL OLIN EL ION LBC RN NERD OER TENNER OPO I 

include cell phones, global positioning system (GPS) devices, computers, tablet computers, and memory storage devices. Once recognized and the finding documented, a chain of custody is started for the physical item. For example, suppose a cell phone is found during a crime scene search. A chain of custody would be started on the phone, which is the physical evidence; the digital evidence would be photos, numbers, messages, and so forth, that are stored electronically within the phone. Both the phone and the data within must be preserved. 

The examination of the data begins by generating a copy of the data for further testing, preserving the original data stored on the phone. The copy must be an exact duplicate (authentic) of the original, and that copy must be made in such a way that there is no chance that the original data is altered. The copying process is typically referred to as imaging. An image is a bit-by-bit replicate of the original device, and it cannot be created by simple copy and paste operations that most users are familiar with. It is possible to copy images and messages from the phone toa computer (files), but that does not duplicate the entire contents as stored on the phone. This arises because of how storage media such as hard drives and chips inside mobile phones store data. The process of imaging and verifying the copy is shown in Figure 20.2. Consider a brand new tablet computer fresh out of the box. The manufacturer of the computer has already installed the software needed to operate the device (the operating system [OS]). Examples of OSs include Apple Mac OS, Unix, Linux, Windows, and Android. As you install software programs or apps (applications), you are writing information to a storage device. Suppose you store a new podcast in the device, listen to it, and then delete it. This operation does not restore the disk to the original condition. Typically, what the “delete” operation does is remove the information that the OS uses to find the file on the storage device. It appears to you as if the file is gone, but it is still stored there, just not easily accessible. The next file you save might overwrite all or part of this region, but the remnants of the file you deleted are still present on the storage media. Given that even a simple computer device with an OS is constantly creating, storing, deleting, and overwriting the storage media, the contents of the disk at any one location are difficult to predict. In addition, a file is not necessarily stored in one piece; it may be broken up into many smaller portions and stored wherever space permits. When you recall that data (say a photo), the OS reassembles the data to display the image. All these operations are invisible to the user, but all leave “footprints” on the storage media. Where and how the data is stored on one device differs from how and where it is stored on the other. 

To be admissible, the copy has to be proven as exact. This is usually verified by a technique called hashing. A hashing algorithm uses the original information as input and uses an algorithm to create an output string that is unique to the original at the bit-level of detail. Currently, the MD5 (Message Digest 5) algorithm is commonly used, but there are many others. Consider the text sentence Take a left at Albuquerque, which is used in the example in Figure 20.2. The MD5 hash for this string is €9618b637bb5d4250e740f212e62630f. If the sentence is changed slightly by 

MDS Hash of image: 

###### e9618b637bb5d4250e740f212e62630f 



<!-- Start of picture text -->
Write  blocker<br>File:  Take  a  left  at Albuquerque<br>MD5  Hash  of original  data:<br>29618b637bb5d4250e740f212e62630f<br><!-- End of picture text -->



<!-- Start of picture text -->
100100110101000101...<br><!-- End of picture text -->

FIGURE 20.2 a write blocking device so that the data can only flow one way to the analysis station. The hash values How storage devices are imaged. The digital evidence on the phone is protected by match, proving that the copy is exact and valid. 

310 20.4 Cell Phones and GPS 

misspelling the city name as Albuquerque, the hash string changes to 4f3ed76bdf3dc60d282eab241f3lea07. Even a nearly invisible change, such as inserting an extra space between the word at and Albuquerque, changes the hash to 1a2126defe80b0dc0f8751023alc5b11. Thus, if the hash of the copy is the same as the hash of the original, the original has been successfully imaged. [he original would be set aside and forensic analysis undertaken on the copy or copies. As long as a copy is shown to be authentic, it can be analyzed. Note in Figure 20.2 that a write blocker is shown. This is a hardware device that is placed between the evidence and the device that the data is being copied to. The blocker prevents any data from being written to the original device and ensures that the original digital data has not been altered as part of the copying process. Another use of hash values is as a means to represent images. Sadly, computers and the Internet have become the ancillary in crimes related to sexual exploitation and child pornography. Sharing images and videos is one of the ways these crimes are enabled and committed. Hash values of an image file can be generated and added to lists that can be monitored and tracked. The FBI has established a task force dedicated to finding and prosecuting such crimes against children: Violent Crimes Against Children/Online Predators (VCAC; www.fbi.gov/investigate/ violent-crime/cac). There are numerous software packages available to conduct forensic analysis. Examples of analyses include recovering erased or deleted files and images, reconstructing web search histories, and searching a storage device for a specific text string, such as a name. This software may be purchased from companies, but there are also open-source tools available. Because law enforcement and digital forensics experts rely on these tools, it was recognized that independent testing of these tools was vital. The task fell to the National Institute of Standards and Technology (NIST), which in collaboration with other agencies, established the Computer Forensics Tool Testing (CFTT) program and website. NIST also established a Computer Forensics Tool Catalog that helps investigators find the right software tool for a specific task, ranging from cloud services tools to social media to voice over Internet protocol (VoIP) or computer calling. A recent addition to the site is tools for the analysis of digital evidence related to drones. 

### 20.4 CELL PHONES AND GPS 

As cell phones have become ubiquitous, they have become a common form of physical and digital evidence. The increasing capabilities of these devices means that phones can contain photos, videos, and voice recordings in addition to data about where the phone has been. The evolution of cell phones from bulky “car phones” to smart phones is shown in Figure 20.3. Cell phones are called “cells” or “cellular” because of the way the network coverage is designed (Figure 20.4). At a basic level, a mobile phone can be thought of as a computer with internal storage and a radio transmitter. To greatly simplify, when you place a call, the phone transmits a signal that is picked up by towers that are close enough to detect it. The strength of the radio signal gets weaker over distance and eventually becomes too weak to be detected. The tower relays the signal and the call along until it reaches the phone that you dialed. The area around a tower is a cell and the network of these cells creates the cellular network. It is sometimes possible to determine the location of a phone at any given time based on the strength of the signal received at a tower. The closer a phone is to the tower, the stronger the signal. If more than one tower detects a signal, the location of the source can be located using a technique called triangulation (Figure 20.5). The strength of the signal received at the tower to the left (purple) is measured and corresponds to a distance of 2 miles. If that were the only data available, all that could be said for certain is that the phone is somewhere 2 miles from the tower, but where on that circle can’t be determined. Now add the data from the middle tower (yellow); the signal strength indicates that the phone is somewhere along the circle 10 miles away. Adding the data from the third tower (right, green) adds the 20-mile circle; where those three circles intersect is where the signal originated. This concept can be expanded to reconstruct the route a phone traveled over time (Figure 20.6). Here, the same set of towers has been overlaid on a map to show a simplified example. If a phone was recovered and the movement of the phone and its owner is critical to a case, records of contacts with towers can help reconstruct the route taken. During stages 1—3 of the drive, only 

Chapter 20 —- Computer Forensics 311 

FIGURE 20.3 Evolution of cell phones from the late 1980s to the present. Notice how the early models had external antennas; modern phones have antennas as well, but they are internal. 



<!-- Start of picture text -->
Signal  strength<br><!-- End of picture text -->



<!-- Start of picture text -->
4<br><!-- End of picture text -->

FIGURE 20.4 Simplified diagram of a cellular network. Signals are passed from tower to tower to reach their destination. The closer a phone is to a tower, the stronger the signal, if there are no obstructions between the phone and the tower. 

tower 1 (T1) would detect signal from the phone. Once the car is on the interstate and heading west, T2 would detect a signal that would start out relatively weak and get stronger, reaching maximum strength near Sedillo. This is the closest the phone got to T2. Moving farther west, the T2 (and T1) signals become weaker. To the west of Sedillo, T3 will start detecting a weak signal. Near point 5, the T2 signal again strengthened and then decreased, and by the time the phone is at point 6, only T3 will be detecting signal. Although greatly simplified, this is the process used to recreate the movement of the phone. 

Under ideal conditions, records of signals received at towers may be useful in determining where a phone was at a given time, but interpretation must be undertaken with caution. The examples shown here are meant to be used for illustration purposes. Suppose you live in a city along with thousands of others packed into a small area. Many people are using their phones at the same time, which can exceed the capacity of towers. In that case, signals can be routed 

312 20.4 Cell Phones and GPS 



<!-- Start of picture text -->
Weak  signa<br>=  ~<br>~<br>~<br>»%<br>XN<br>\<br>\<br>\  5<br>\  ov<br>hinge<br>rier.  cens Berens poet<br>pe  orn  ;<br>/<br>/<br><-<br>N  4<br><!-- End of picture text -->



<!-- Start of picture text -->
PY<br><!-- End of picture text -->

FIGURE 20.6 Applying the concept of triangulation to retrace the route of a moving car. 

through other towers. This and many other, often complex, factors determine the route that a cell phone call actually takes when being transmitted from the caller to the receiver. As shown in Figure 20.4, the network consists of many towers, but that does not mean that a call will always pass from one tower to another using the shortest distance between your phone and the person you are calling. Even in simple cases, such as shown in Figure 20.5, triangulation does not pinpoint a position of a phone exactly; rather, it defines an area of various sizes. It is important to keep this in mind. 

If signals sent to cell towers are usually not reliable for pinpointing a location, how can a smart phone be used to provide reliable directions when walking or driving? To accomplish that, location data has to be accurate down to a few feet and adjust in real time. The reason is that smart 

313 

Chapter 20 - Computer Forensics 

phones have GPS chips that perform a different function than the hardware responsible for using the phone. GPS, first introduced to the public in the 1990s, utilizes multiple satellites to provide reliable information on your location, including elevation. As an example of that complexity, the account factors that arise from Einstein’s theory of relativity. However, concepts of triangulation are still used to find location, but the system is much more advanced than radio triangulation. satellites used contain clocks that are accurate to a tiny fraction of a second and that take into 

##### MH370 AND SATELLITE LOCATION 



<!-- Start of picture text -->
aye  is  fires<br><!-- End of picture text -->

Malaysian Airlines flight 370 with 293 people aboard took off from Kuala Lumpur in the early morning hours of March 7, 2014. The flight was headed to Beijing but went missing, and as of this writing, the plane has not been found, although a few pieces of wreckage have been located in the area of the southern Indian Ocean. Satellite data was used to determine the likely flight path and impact area of the airliner. Unfortunately, these areas are remote and the water is very deep, making the search extremely difficult. Modern airliners routinely communicate (ping) satellites as they fly to provide information on performance, but this type of communication is not meant to identify specific locations like GPS. However, as with cell phones, it is possible to utilize these signals to help locate areas in which the plane likely flew and ultimately crashed. The procedures used are conceptually similar to triangulation. In the lower right side of the figure, signals are shown moving between the plane and the ground station via a satellite. However, in this case, the plane and the satellite are both moving quickly, unlike our example with a cell tower and a phone, which if moving is moving relatively slowly. As a result, the frequency of the transmission (F) is altered by the motion itself. This is an example of the Doppler effect; when you stand still and a train approaches and then passes you, the frequency increases and the pitch of the noise increases as the train approaches and decreases as it moves past and away. In this case, the change in frequency was used to help estimate distances between the plane, satellite, and receiver. The arcs of space that the satellite monitors vary as the earth and satellite move, resulting in arcs on the map. If the plane is somewhere along the arc, it can communicate with the satellite. However, as noted with cell phones (Figure 20.4), with only one piece of data, all that can be said for certain is that the plane is somewhere on that arc. By combining data from several communications, it was possible to estimate the plane’s likely path and where it crashed. However, as with cell phone location, these are probable areas or zones, not pinpoint locations. 

Source: Ashton, C., et al., The Search for MH370, Journal of Navigation 68, no. 1 (Jan 2015): 1-22. Open-access publication. DOI: 10.1017/S037346331400068x. 

314 = =20.5 Cybercrime and the Internet of Things 

### 20.5 CYBERCRIME AND THE INTERNET OF THINGS 

Each year, more devices are connected to the Internet, expanding the IoT with additional smart devices. Law enforcement and digital evidence specialists are understandably concerned about the vulnerability of the loT to attacks such as ransomware. An overview of the loT and threats is shown in Figure 20.7. The lol works over the Internet, which in the figure is shown as a cloud. In the context of computers and computer forensics, the cloud describes storage locations that are not local to a personal or individual device. If you store a file or photo “in the cloud,” the file is stored in a location that is maintained by a company or other entity. Current examples of cloud-based storage are Microsoft’s OneDrive®, Apple’s iCloud®, and Dropbox®. Cloud storage still requires a physical storage media, such as a hard drive, but that hard drive is not located on your device. Many software applications are cloud-based as well, which means the program runs on a remote computer that you access, but the entirety of the program or app is not stored on the local device. The digital evidence is still created, but not exclusively on a single device. 

Many devices on the IoT do not have features that make them vulnerable to ransomware attacks given that their primary purpose is data transmission and receipt. Smart microphones/speakers (current examples include Alexa® by Amazon and Echo® by Google are voice-activated devices that communicate through the Internet but do not do a significant amount of internal computing. However, as these devices add capability, the threat increases. Hospitals (Figure 20.7 upper left) have already become frequent targets of cyberattacks. The challenge presented to computer forensics will grow along with the sophistication of the IoT. 



<!-- Start of picture text -->
Smart  industries<br>Smart  hospital  .<br>Smart  transportation  ~~~<br>7<br>>  NF  Smart  school<br>xg?<br>Smart  building<br><!-- End of picture text -->

Chapter 20 - Computer Forensics 315 

### 20.6 REVIEW MATERIAL: KEY CONCEPTS AND QUESTIONS 

##### 20.6.1 KEY TERMS AND CONCEPTS 

Ancillary Cellular network Cloud Cybercrime Digital evidence Hacking Hashing Identity theft Imaging Intellectual property Internet of things Malware Operating system Peer-to-peer Phishing Ransomware Royalty 

Triangulation 

Voice over Internet protocol Write blocker 

##### 20.6.2 REVIEW QUESTIONS 

1. Suppose a person murders another and attempts to conceal the crime by writing a suicide note on the victim's tablet computer. Is this a cybercrime or is the digital evidence ancillary? 

- i) . Search online for an MD-5 hash generator. What is the hash for your name? Try it without using capital letters. Does it change? 

3. When you take a picture on your phone and later delete it, is it “gone”? Why or why not? 

   - What about a text message? 

- 4, Using the diagram below, describe the relative signal strengths at each tower for all three locations based on the ideal of triangulation. 

5. Why must triangulation of cell phone tower signals be interpreted with caution? 

6. Suppose that a suspect is arrested and found to be in possession of one the newest models of smart phones with all features on. What types of digital evidence might be found on this device? 

316 Bibliography and Further Reading 

# nL 

- . Are digital images and videos taken at a crime scene by crime scene investigators considered to be digital evidence? Why or why not? 

8. Why is the process of imaging a disk different than copying and pasting? 

- 9, A person manages to hack into a film studio computer and download a copy of a summer blockbuster before it is released. He sends this to 10 other hackers using a P2P protocol. If 1 of the 10 is arrested and found to have a copy on her computer, where would investi- 

gators search for digital evidence? 

10. Why are write blockers critical to ensuring the integrity of digital evidence? 

11. In Figure 20.7, an icon for “Smart People” is shown. What do you think this means in terms of the lol’? What devices might be included? 

### BIBLIOGRAPHY AND FURTHER READING 

##### BOOKS 

Holt, T. J., Sossler, A. M., Seigfried-Spellar, K. C. Cybercrime and Digital Forensics. 2nd ed. New York: Routledge, 2018. ISBN: 978-1138238732. 

- Middleton, B.A History of Cyber Security Attacks: 1980 to Present. Boca Raton, FL: CRC Press, 2017. ISBN: 9781498785860. 

- Steinmetz, K. F., and Nobles, M. R. Technocrime and Criminological Theory. Boca Raton, FL: CRC Press, 2017. ISBN: 978-1138305205. 

###### ARTICLES 

Chung, H., Park, J., and Lee, S. Digital Forensic Approaches for Amazon Alexa Ecosystem. Digital Investigation 22 (Aug 2017): S15—-S25. 

- Yaqoob, I., Ahmed, E., Rehman, M. H. U., Ahmed, A. I. A., Al-Garadi, M. A., Imran, M., and Guizani, M. The Rise of Ransomware and Emerging Security Challenges in the Internet of Things. Computer Networks 129 (Dec 2017): 444—458. 

###### WEBSITES 

Link 

https//www.nist.gov/topics/digital-multimedia-evidence https://toolcatalog.nist.gov/index.php https://www.cftt.nist.gov/index.htm| https://www.npr.org/sections/therecord/201 1/03/23/134622940/ the-mp3-a-history-of-innovation-and-betrayal 

https://www.swgde.org/ 

http://forensicswiki.org/wiki/Main_Page 

Description 

NIST website on digital evidence and links to tools NIST Computer Forensics Tool Catalog NIST Computer Forensics Tool Testing website Information on the history of the MP3 file format 

Scientific Working Group on Digital Evidence; the page describing “myths’ is particularly interesting Website with open-source tools and other information regarding digital forensics
