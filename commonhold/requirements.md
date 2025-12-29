
# Beit Meshutaf – Detailed Requirements & Use Cases

## 1. Introduction

### 1.1 Purpose
The purpose of this document is to define the functional and non-functional requirements of the Beit Meshutaf system – 
a collaborative real-estate platform that manages projects, purchase groups, buyers, and developers. 
The platform will allow brokers to create/manage projects, developers to submit and manage offers, 
and buyers to join purchase groups, sign contracts, and track progress.

### 1.2 Scope
The system supports three main actors:
- **Broker** – manages projects, purchase groups, permissions, commissions, and reports.
- **Developer** – submits projects, manages documentation, communicates with buyers, and updates project progress.
- **Buyer** – joins purchase groups, signs documents, makes payments, and tracks project status.

The system also includes cross-cutting features such as notifications, digital signatures, and analytics.

---

## 2. Actors
- **Broker (System Manager)**
- **Developer (Project Supplier)**
- **Buyer (End Customer)**
- **System Services** (notifications, signatures, payments, analytics)

---

## 3. Use Cases

Each use case includes: **ID, Name, Description, Actors, Preconditions, Flow, Postconditions.**

### 3.1 Broker Use Cases

#### UC-101 – Create New Project
- **Actor:** Broker  
- **Precondition:** Broker is authenticated  
- **Description:** Broker creates a new real estate project in the system  
- **Flow:**
  - Login to management interface  
  - Enter project details  
  - Upload media  
  - Select status (Draft/Published)  
- **Postcondition:** Project is added to repository and becomes visible (if published)

#### UC-102 – Create Purchase Group
- **Actor:** Broker  
- **Precondition:** At least one active project exists  
- **Description:** Broker opens a purchase group linked to a project  
- **Flow:**
  - Select a project  
  - Define conditions (min participants, terms, deadline)  
  - Publish group  
- **Postcondition:** Group is available for buyers to join

#### UC-103 – Manage Purchase Groups
- **Actor:** Broker  
- **Description:** Broker manages active groups  
- **Flow:**
  - Update group status  
  - Add/remove buyers  
  - Send group messages  
  - Close/delete group  
- **Postcondition:** Group state is updated accordingly

#### UC-104 – Assign Developer to Group
- **Actor:** Broker  
- **Description:** Broker connects a developer to a forming group  
- **Flow:**
  - Select a developer  
  - Schedule meeting with group members  
- **Postcondition:** Developer is linked to group; meeting scheduled

#### UC-105 – System Management
- **Actor:** Broker  
- **Description:** Broker manages overall platform  
- **Flow:**
  - View all users  
  - Manage permissions  
  - Generate reports  
  - Manage SLA  
  - Manage commissions  
- **Postcondition:** Platform administration executed

---

### 3.2 Developer Use Cases

#### UC-201 – Register & Verify Profile
- **Actor:** Developer  
- **Precondition:** Developer contacted Beit Meshutaf and accepted terms  
- **Description:** Developer creates account, submits details and documents  
- **Flow:**
  - Fill registration form  
  - Upload company docs, portfolio  
- **Postcondition:** Account is pending approval

#### UC-202 – Submit New Project
- **Actor:** Developer  
- **Description:** Developer submits project for evaluation  
- **Flow:**
  - Upload plans  
  - Provide costs, timelines, regulatory info  
- **Postcondition:** Project appears as Pending Approval

#### UC-203 – View Open Groups
- **Actor:** Developer  
- **Description:** Developer browses groups without assigned developers  
- **Flow:**
  - Access open groups page  
- **Postcondition:** Developer may propose engagement

#### UC-204 – Upload Documents for Buyers
- **Actor:** Developer  
- **Description:** Developer uploads documents  
- **Flow:**
  - Upload agreements, technical specs, brochures, forms  
- **Postcondition:** Documents available for buyers

#### UC-205 – Communicate with Buyers/Broker
- **Actor:** Developer  
- **Description:** Developer uses system chat/messaging  
- **Flow:**
  - Send updates  
  - Share presentations  
  - Answer questions  
- **Postcondition:** Communication channel established

#### UC-206 – Manage Project Status
- **Actor:** Developer  
- **Description:** Developer updates project stages and sends reports  
- **Flow:**
  - Update planning, permits, construction phases  
- **Postcondition:** Buyers receive periodic updates

---

### 3.3 Buyer Use Cases

#### UC-301 – Register
- **Actor:** Buyer  
- **Description:** Buyer registers via email/phone or social login  
- **Flow:**
  - Enter credentials  
  - OTP verification  
- **Postcondition:** Account created

#### UC-302 – Browse Active Projects
- **Actor:** Buyer  
- **Description:** Buyer searches projects  
- **Flow:**
  - Filter by location, price, status, apartment type  
- **Postcondition:** Projects displayed

#### UC-303 – Join Purchase Group
- **Actor:** Buyer  
- **Description:** Buyer joins group with a single click  
- **Flow:**
  - Fill out info  
  - Submit intent declaration  
- **Postcondition:** Group status updated to include buyer

#### UC-304 – Communicate
- **Actor:** Buyer  
- **Description:** Buyer communicates with broker/developer  
- **Flow:**
  - Send messages  
  - Receive updates  
- **Postcondition:** Communication completed

#### UC-305 – Documents & Digital Signing
- **Actor:** Buyer  
- **Description:** Buyer views and signs agreements digitally  
- **Flow:**
  - Open document  
  - Sign digitally  
  - Save signed copy  
- **Postcondition:** Signed documents stored

#### UC-306 – Payments
- **Actor:** Buyer  
- **Description:** Buyer makes payments (deposit/commitment fee)  
- **Flow:**
  - Enter payment details  
  - Confirm payment  
- **Postcondition:** Receipt issued and payment status updated

#### UC-307 – Track Group Status
- **Actor:** Buyer  
- **Description:** Buyer views group dashboard  
- **Flow:**
  - Check participants %  
  - View project status  
  - Check meeting dates  
  - See planning/construction progress  
- **Postcondition:** Buyer updated on group progress

---

### 3.4 System-Wide Use Cases

#### UC-401 – Notifications
- **Actor:** System  
- **Description:** System sends reminders  
- **Flow:**
  - Send reminders for signing, meetings, progress  
- **Postcondition:** Notifications received

#### UC-402 – Digital Signature Integration
- **Actor:** System  
- **Description:** Integration with external signing services  
- **Flow:**
  - Call external API  
  - Manage versions  
  - Encrypt signatures  
- **Postcondition:** Documents signed securely

#### UC-403 – Analytics & Reports
- **Actor:** System  
- **Description:** System generates insights for brokers  
- **Flow:**
  - Track active groups  
  - Measure closing rate  
  - Segment clients  
- **Postcondition:** Analytics report generated

---

## 4. Non-Functional Requirements
- **Security:** Encrypted storage for documents, secure API.  
- **Scalability:** Must support thousands of concurrent users.  
- **Availability:** 99.5% uptime SLA.  
- **Usability:** Simple onboarding, mobile-first design.  

---

## 5. Milestones
- **Milestone 1 – MVP:** Project & group creation, basic registration, communication, notifications.  
- **Milestone 2 – Extended Features:** Digital signing, payments, advanced status management, permissions.  
- **Milestone 3 – Full System:** Analytics, SLA management, commissions, integrations.  
