// ===== COURSE MODULES DATA =====
// All 9 modules with full lesson content, key points, practical tasks, and assignments.

const MODULES = [
  {
    id: 1,
    title: "Introduction to Computers",
    lessons: [
      {
        title: "What Is a Computer?",
        notes: "A computer is an electronic device that accepts data as input, processes it according to a set of instructions, and produces results as output. Computers are used in almost every area of modern life — from schools and hospitals to banks and businesses. The word 'computer' originally referred to a person who performed mathematical calculations, but today it describes a machine that can perform a wide range of tasks automatically.\n\nComputers work by following step-by-step instructions called programs. These programs tell the computer exactly what to do with the data it receives. The ability to follow different programs makes the computer a versatile tool — the same machine can be used to write a letter, browse the internet, play music, and manage financial accounts."
      },
      {
        title: "History of Computers",
        notes: "The history of computers dates back to the early 19th century when Charles Babbage designed the Difference Engine, a mechanical calculator. In 1936, Alan Turing proposed the concept of a universal computing machine. The first electronic computers were built in the 1940s, including the ENIAC (Electronic Numerical Integrator and Computer) in 1945, which weighed 30 tonnes and filled an entire room.\n\nComputers have evolved through five generations. First generation computers used vacuum tubes. Second generation computers used transistors. Third generation computers used integrated circuits. Fourth generation computers used microprocessors — this is the era of personal computers starting in the 1970s. Fifth generation computers focus on artificial intelligence and parallel processing."
      },
      {
        title: "Types of Computers",
        notes: "Computers come in many forms depending on their purpose and size. Supercomputers are the most powerful machines, used for weather forecasting, scientific research, and nuclear simulations. Mainframe computers are large machines used by organizations to handle millions of transactions daily, such as in banking systems. Minicomputers are medium-sized machines used in medium-sized businesses.\n\nPersonal computers are designed for individual use. They include desktop computers, which sit on a desk and have separate components such as a tower, monitor, keyboard, and mouse. Laptop computers are portable, with all components built into one unit. Tablets are touchscreen devices that are even more portable. Smartphones are pocket-sized computers that combine a phone with computing power."
      }
    ],
    keyPoints: [
      "A computer is an electronic device that processes data and produces information.",
      "Computers follow instructions called programs.",
      "All computers have four basic functions: input, processing, storage, and output.",
      "Computers have evolved through five generations from vacuum tubes to artificial intelligence.",
      "Types include supercomputers, mainframes, personal computers, laptops, tablets, and smartphones."
    ],
    practicalTask: "Switch on a computer, observe the startup process, and identify the main hardware components you can see — the monitor, keyboard, mouse, and system unit. Write down what you observe during the startup.",
    assignment: "Write a short paragraph explaining what a computer is and give three examples of how computers are used in your community. Identify which type of computer each example uses."
  },
  {
    id: 2,
    title: "Computer Parts and Basic Operations",
    lessons: [
      {
        title: "Hardware Components",
        notes: "Hardware refers to all the physical parts of a computer that you can touch and see. The Central Processing Unit (CPU) is the brain of the computer. It performs all calculations and executes program instructions. Modern CPUs can perform billions of calculations per second.\n\nThe motherboard is the main circuit board that connects all computer components. The Random Access Memory (RAM) is the working memory that stores data the computer is currently using. When you open a program, it is loaded into RAM so the CPU can access it quickly. More RAM means your computer can handle more tasks at once.\n\nStorage devices such as Hard Disk Drives (HDD) and Solid State Drives (SSD) store data permanently. The difference is that HDDs use spinning magnetic disks while SSDs use flash memory, making SSDs faster and more reliable."
      },
      {
        title: "Input and Output Devices",
        notes: "Input devices allow you to send data and instructions into the computer. The keyboard is the most common input device, used for typing text. The mouse allows you to point, click, and select items on screen. A scanner converts physical documents into digital files. A microphone captures sound. A webcam captures video.\n\nOutput devices display or produce results from the computer. The monitor displays visual output. Printers produce hard copies of documents. Speakers produce audio output. Projectors display the screen image on a large surface, useful for presentations and classrooms.\n\nSome devices are both input and output, such as a touchscreen, which receives your touch as input and displays output at the same time. A USB flash drive can also be considered an input and output device as it reads and writes data."
      },
      {
        title: "Operating a Computer Safely",
        notes: "To start a computer, connect all cables securely, ensure the power supply is stable, and press the power button on the system unit. Wait for the operating system to load — this is called booting. During startup, the computer runs a POST (Power-On Self-Test) to check that all hardware is working.\n\nTo shut down a computer properly, always use the operating system's shutdown option rather than pressing the power button directly. Abrupt shutdown can damage files and the operating system. On Windows, click the Start menu and select Shut down. On a Mac, click the Apple menu and select Shut Down.\n\nHandle computer equipment with care. Keep food and liquids away from the keyboard. Hold a laptop by its base, not by the screen. Store removable storage devices such as USB drives safely. Use a surge protector to protect equipment from power fluctuations."
      }
    ],
    keyPoints: [
      "Hardware is the physical parts of a computer.",
      "The CPU is the brain that processes all instructions.",
      "RAM is temporary working memory; storage devices hold data permanently.",
      "Input devices send data into the computer; output devices produce results.",
      "Always shut down computers properly to avoid file damage.",
      "Protect equipment from dust, moisture, and power surges."
    ],
    practicalTask: "Identify and label the hardware components of the computer in front of you. List three input devices and three output devices you can observe or know about. Describe what each device does.",
    assignment: "Draw a simple diagram of a computer showing the CPU, RAM, keyboard, monitor, and mouse. Write one sentence explaining the function of each component."
  },
  {
    id: 3,
    title: "Microsoft Word",
    lessons: [
      {
        title: "Getting Started with Microsoft Word",
        notes: "Microsoft Word is a word processing application used to create, edit, format, and print text documents. It is part of the Microsoft Office suite. To open Word, click the Start menu, find Microsoft Office, and select Microsoft Word. A new blank document opens automatically.\n\nThe Word interface has several key areas. The Title Bar at the top shows the document name and program name. The Ribbon is the toolbar across the top with tabs such as Home, Insert, Page Layout, and Review. Each tab contains groups of related commands. The Document Area is the white space where you type. The Status Bar at the bottom shows information such as page number and word count."
      },
      {
        title: "Typing, Editing, and Formatting",
        notes: "To type in Word, click inside the document area and start typing. The cursor shows where your text will appear. Use the Backspace key to delete characters to the left and the Delete key to remove characters to the right.\n\nFormatting makes your document look professional. To format text, first select it by clicking and dragging the mouse. Then use the Home tab to apply formatting. Bold makes text darker and heavier. Italic makes text slant to the right. Underline puts a line under text. You can change the font type, size, and color using the dropdowns in the Font group.\n\nParagraph formatting controls alignment. Left alignment lines text to the left margin. Center alignment places text in the middle. Right alignment lines text to the right. Justify stretches text so both sides are even, giving a neat appearance."
      },
      {
        title: "Saving, Printing, and Tables",
        notes: "Always save your work regularly to avoid losing it. Press Ctrl+S to save. The first time you save, a dialog box appears asking for a file name and location. Choose a meaningful name such as 'My Letter' and select a folder. Word saves files in the .docx format by default.\n\nTo insert a table, click the Insert tab, select Table, and drag to choose the number of rows and columns. Tables help organize information neatly. You can type inside cells, resize columns by dragging the borders, and format the table using the Table Design tab that appears.\n\nTo print a document, click File then Print. Choose your printer, set the number of copies, and select whether to print all pages or specific pages. Click Print to send the document to the printer. Use Print Preview to see how your document will look before printing."
      }
    ],
    keyPoints: [
      "Microsoft Word is used to create and format text documents.",
      "The Ribbon contains all formatting and editing tools organized in tabs.",
      "Select text before applying any formatting.",
      "Save documents regularly using Ctrl+S.",
      "Tables organize data into rows and columns within a document.",
      "Always use Print Preview before printing to check the layout."
    ],
    practicalTask: "Create a one-page document introducing yourself. Include your name as a bold heading, a short paragraph about yourself, and a table with three rows showing your name, town, and favorite subject.",
    assignment: "Type a letter to a friend telling them about your computer course. Format the letter with a heading, date, greeting, body of at least three paragraphs, and a sign-off. Save it as 'Letter to Friend.docx'."
  },
  {
    id: 4,
    title: "Microsoft Excel",
    lessons: [
      {
        title: "Introduction to Excel and Spreadsheets",
        notes: "Microsoft Excel is a spreadsheet application used for organizing data, performing calculations, and creating charts. A spreadsheet is a grid made up of rows and columns. Rows run horizontally and are numbered 1, 2, 3 and so on. Columns run vertically and are labeled A, B, C and so on. Each box in the grid is called a cell. A cell is identified by its column letter and row number, for example A1, B3, or C10.\n\nTo open Excel, click Start, find Microsoft Office, and select Microsoft Excel. A new workbook opens with one or more sheets. Each sheet is a separate spreadsheet. You can add, rename, and delete sheets using the tabs at the bottom."
      },
      {
        title: "Entering Data and Using Formulas",
        notes: "To enter data, click a cell and type. Text, numbers, and dates can all be entered. Press Enter to move down to the next cell or Tab to move right. You can type a column heading in row one to label your data, such as Name, Age, and Score.\n\nFormulas allow Excel to perform calculations automatically. Every formula starts with an equals sign. To add the values in cells A1 and A2, type =A1+A2 and press Enter. Excel calculates the result. Common formulas include SUM which adds a range of numbers, AVERAGE which finds the mean, MAX which finds the highest value, and MIN which finds the lowest.\n\nTo use the SUM function, click an empty cell and type =SUM(A1:A10). This adds all values from A1 to A10. The colon means 'through'. The formula updates automatically when you change any value in the range."
      },
      {
        title: "Formatting and Creating Charts",
        notes: "Format cells to make data easier to read. Select a cell or range, then use the Home tab to apply bold, change font size, or add background color. To format numbers as currency, right-click the cell, select Format Cells, choose Number, and then Currency.\n\nCharts convert data into visual graphs. To create a chart, first select the data you want to visualize, including headings. Click the Insert tab and select a chart type. Bar charts compare values. Line charts show trends over time. Pie charts show proportions as slices of a circle. Excel inserts the chart on the sheet and you can move and resize it.\n\nAlways give your chart a clear title. Label the axes so viewers understand what is being measured. Charts make it easier to spot trends and communicate data quickly."
      }
    ],
    keyPoints: [
      "Excel organizes data in rows and columns. The intersection is called a cell.",
      "Cells are identified by column letter and row number, such as B4.",
      "Every formula starts with an equals sign.",
      "SUM, AVERAGE, MAX, and MIN are common Excel functions.",
      "Format cells to display numbers as currency, percentages, or dates.",
      "Charts present data visually and help identify patterns."
    ],
    practicalTask: "Create a spreadsheet with columns for Name, Subject, and Score. Enter five students with their scores. Use the SUM function to find the total score and the AVERAGE function to find the class average. Format the scores column with a yellow background.",
    assignment: "Create an Excel spreadsheet tracking monthly expenses. Use categories such as food, transport, airtime, and rent. Enter data for three months. Create a chart showing which category had the highest spending."
  },
  {
    id: 5,
    title: "Microsoft Access",
    lessons: [
      {
        title: "What Is a Database?",
        notes: "A database is an organized collection of related data stored so it can be easily accessed, managed, and updated. Databases are used everywhere — hospitals store patient records, schools store student grades, businesses store customer details.\n\nMicrosoft Access is a database management system. It allows you to create databases, store data in structured tables, search for specific records, and generate reports. Access is suitable for small to medium-sized organizations that need to manage structured data without a professional database server."
      },
      {
        title: "Tables, Fields, and Records",
        notes: "In Access, data is stored in tables. A table is similar to an Excel spreadsheet with rows and columns. However, in a database, columns are called fields and rows are called records. A field is a specific category of information, such as FirstName, LastName, or PhoneNumber. A record is a complete set of information about one item, such as all the details of one student.\n\nTo create a table, open Access, create a new database, and click Table Design. Define your fields by giving each one a name and choosing the data type. Text fields store words. Number fields store numeric values. Date/Time fields store dates. The Primary Key is a field that uniquely identifies each record, such as a Student ID number."
      },
      {
        title: "Queries, Forms, and Reports",
        notes: "A query allows you to search and filter data from your tables. For example, you can create a query to find all students who scored above 80, or all customers from Nairobi. To create a query, click the Create tab and select Query Design. Choose the table, add the fields you want, and set your criteria.\n\nForms provide a friendly interface for entering data. Instead of typing directly into a table, users fill in a form that looks like a physical document. Click Create and select Form Wizard to build a form automatically from your table fields.\n\nReports format your data for printing. A report can show a list of all students, a summary of sales, or any organized view of your data. Use the Report Wizard to create a report by selecting the table and fields to include."
      }
    ],
    keyPoints: [
      "A database is an organized collection of related information.",
      "Tables store data in fields (columns) and records (rows).",
      "A primary key uniquely identifies each record.",
      "Queries search and filter data based on conditions.",
      "Forms provide a user-friendly interface for data entry.",
      "Reports format and print data from your database."
    ],
    practicalTask: "Create a simple student database with a table containing the fields: StudentID, FirstName, LastName, Class, and Score. Enter five student records. Create a query to display only students with a Score above 70.",
    assignment: "Design a database for a small library. Include tables for Books (BookID, Title, Author, Year) and Borrowers (BorrowerID, Name, Phone). Write a report explaining how the database would help the librarian manage book loans."
  },
  {
    id: 6,
    title: "Internet and Email",
    lessons: [
      {
        title: "Understanding the Internet",
        notes: "The Internet is a global network of millions of computers connected together. It allows users to share information, communicate, and access services from anywhere in the world. The World Wide Web (WWW) is a system of web pages connected by links that you access through the Internet using a web browser.\n\nA web browser is software that allows you to visit websites. Popular browsers include Google Chrome, Mozilla Firefox, Microsoft Edge, and Safari. To visit a website, type its address — called a URL (Uniform Resource Locator) — into the browser's address bar. For example, www.google.com takes you to Google's search engine.\n\nSearch engines help you find information on the Internet. Google is the most popular. Type keywords into the search box and press Enter. The search engine returns a list of relevant web pages ranked by relevance."
      },
      {
        title: "Email Communication",
        notes: "Email (electronic mail) allows you to send and receive messages instantly over the Internet. An email address has two parts separated by the @ symbol. The part before @ is the username and the part after is the domain, for example john.doe@gmail.com.\n\nTo send an email, open your email service such as Gmail. Click Compose to start a new message. In the To field, type the recipient's email address. The Subject line summarizes the topic of your email. Type your message in the main body area. You can attach files such as documents or photos by clicking the attachment button. Click Send when ready.\n\nAlways write professional emails with a clear subject line, a proper greeting, a concise message, and a polite sign-off. Check your spelling before sending. Avoid writing in all capital letters as it appears like shouting."
      },
      {
        title: "Online Safety",
        notes: "Staying safe online is essential. Never share your passwords with anyone, including friends. Use strong passwords with a mix of letters, numbers, and symbols. Do not use the same password for multiple accounts.\n\nBe careful about what personal information you share online. Avoid posting your home address, phone number, or school name on social media or unfamiliar websites. Phishing is a scam where criminals send fake emails pretending to be banks or well-known companies to steal your password or credit card details. Never click suspicious links in emails.\n\nOnly download files from trusted sources. Downloading from unknown websites can install viruses on your computer. Use antivirus software to protect your computer and keep it updated regularly."
      }
    ],
    keyPoints: [
      "The Internet is a global network that connects computers worldwide.",
      "A web browser is used to visit websites using a URL.",
      "Search engines such as Google help find information online.",
      "Email allows fast communication and file sharing.",
      "Use strong, unique passwords for every account.",
      "Be cautious of phishing scams and suspicious links."
    ],
    practicalTask: "Open a web browser and search for 'how computers work' on Google. Visit one of the results and read the page. Then open Gmail or another email service and compose a practice email to your instructor summarizing what you found.",
    assignment: "Write a guide for a friend who has never used the Internet before. Explain what the Internet is, how to open a browser, how to search for information, and how to send an email. Make it simple and easy to follow."
  },
  {
    id: 7,
    title: "File Management",
    lessons: [
      {
        title: "Understanding Files and Folders",
        notes: "A file is a collection of data stored under one name on a computer. Files can contain text, images, music, videos, or programs. Every file has a name and an extension that identifies its type. For example, Report.docx is a Word document and Photo.jpg is a JPEG image file.\n\nA folder, also called a directory, is a container used to organize files. Folders can be placed inside other folders, creating a hierarchy. Good file organization helps you find documents quickly and keeps your computer tidy. Think of folders like drawers in a filing cabinet — each drawer contains related documents."
      },
      {
        title: "Managing Files on Your Computer",
        notes: "On Windows, File Explorer is the tool for managing files and folders. Open it by pressing the Windows key and E together. You will see the left panel showing drives and shortcuts, and the right panel showing the contents of the selected location.\n\nTo create a new folder, right-click in an empty area, select New, and then Folder. Type a name and press Enter. To copy a file, right-click it and select Copy. Navigate to the destination folder and right-click, then select Paste. To move a file, use Cut instead of Copy. To rename a file, right-click and select Rename. To delete a file, press the Delete key — deleted files go to the Recycle Bin and can be recovered until you empty the bin.\n\nRegularly organize your files. Create folders for different topics such as School, Work, and Personal. Move related files into the correct folders. Delete files you no longer need."
      },
      {
        title: "Backup and Storage",
        notes: "Backing up means making a copy of your files in a separate location so you do not lose them if your computer breaks down or a file is accidentally deleted. There are several ways to back up files. External hard drives are portable devices that can store large amounts of data. USB flash drives are smaller and convenient for everyday file transfer. Cloud storage services such as Google Drive, Dropbox, and OneDrive store files on the Internet so you can access them from any device.\n\nTo back up to Google Drive, install the app or visit drive.google.com, sign in with a Google account, and upload your files. Files stored in the cloud are protected even if your physical computer is lost or stolen.\n\nDevelop a habit of backing up important documents at least once a week. Label backups clearly with dates so you can identify which version is most recent."
      }
    ],
    keyPoints: [
      "A file stores data and has a name and extension that identifies its type.",
      "Folders organize files into a structured hierarchy.",
      "File Explorer on Windows is used to navigate, create, copy, move, and delete files.",
      "Always use descriptive names for files and folders.",
      "Backup important files to an external drive or cloud service regularly.",
      "Google Drive, Dropbox, and OneDrive are popular cloud storage options."
    ],
    practicalTask: "On your computer, create a folder called 'My Course Work'. Inside it, create three subfolders called 'Notes', 'Assignments', and 'Downloads'. Move or save your Word document from the previous module into the Assignments folder.",
    assignment: "Create a personal file organization plan. List at least five folders you would create on your computer and explain what files would go in each folder. Describe your backup strategy — where and how often you will back up your important files."
  },
  {
    id: 8,
    title: "Basic Graphic Design",
    lessons: [
      {
        title: "Principles of Good Design",
        notes: "Graphic design is the art of creating visual content to communicate messages. Good design follows fundamental principles. Balance means distributing visual elements evenly so the design does not look lopsided. Contrast means using differences in color, size, or shape to make important elements stand out. Alignment means arranging elements in a straight line or grid so the design looks organized.\n\nRepetition means using consistent colors, fonts, and styles throughout a design to create unity. Proximity means grouping related elements together so the viewer understands they are connected. White space — also called negative space — is the empty area around design elements. Proper white space makes a design look clean and prevents it from feeling cluttered."
      },
      {
        title: "Typography and Color",
        notes: "Typography is the art of arranging text to make it readable and visually appealing. Choose fonts that match the tone of your message. Serif fonts such as Times New Roman have small decorative strokes at the ends of letters and are often used in formal documents. Sans-serif fonts such as Arial do not have these strokes and look modern and clean.\n\nLimit your design to two or three fonts to maintain consistency. Use one font for headings and another for body text. Make sure the font size is large enough to be read easily — body text should generally be at least 11 or 12 points.\n\nColor communicates emotions and messages. Green is associated with nature, health, and growth. Blue conveys trust and calm. Red suggests urgency or energy. Yellow communicates warmth and optimism. Choose colors that match the purpose of your design and ensure sufficient contrast between the text and background for readability."
      },
      {
        title: "Using Design Tools",
        notes: "Canva is a free online design tool that is perfect for beginners. Visit canva.com and create a free account. You can choose from hundreds of templates for posters, flyers, social media posts, presentations, and more. Drag and drop elements such as text, images, icons, and shapes to customize the template.\n\nMicrosoft Word also has basic design features. You can add colored text boxes, insert shapes, and combine text with images to create simple certificates, flyers, and cards. Use the Insert tab to access these features.\n\nWhen designing, always start with a clear idea of your audience and message. Sketch a rough layout on paper first. Keep the design simple — too many elements make it confusing. Save your final design in the appropriate format. JPEG or PNG files are used for images. PDF files preserve the layout when sharing for printing."
      }
    ],
    keyPoints: [
      "Good design follows the principles of balance, contrast, alignment, repetition, and proximity.",
      "Typography involves selecting and arranging fonts to enhance readability.",
      "Limit designs to two or three fonts for consistency.",
      "Colors communicate emotions — choose colors that match your message.",
      "Canva is a beginner-friendly tool for creating professional designs online.",
      "Save designs as PDF for printing and JPEG or PNG for digital use."
    ],
    practicalTask: "Using Canva or Microsoft Word, design a simple class timetable or notice board poster. Include a heading, at least two colors from the Smartfuture palette (green and white), and organized text. Print or screenshot your finished design.",
    assignment: "Design a promotional flyer for an imaginary computer training event in your town. Include the event name, date, location, and contact details. Apply at least three design principles and explain the choices you made."
  },
  {
    id: 9,
    title: "Computer Safety and Cybersecurity",
    lessons: [
      {
        title: "Understanding Computer Threats",
        notes: "A computer virus is malicious software designed to damage files, slow down your computer, or steal information. Viruses spread through infected files, email attachments, or compromised websites. A worm is similar but can spread itself automatically across networks without needing a user to open a file. Ransomware encrypts your files and demands payment to restore access.\n\nSpyware secretly monitors your activities and collects personal information such as passwords and banking details without your knowledge. Adware displays unwanted advertisements and can slow down your browser. Phishing is a social engineering attack where criminals create fake emails or websites that look legitimate to trick you into entering your login credentials or financial information.\n\nUnderstanding these threats is the first step to protecting yourself. The majority of infections occur because users open suspicious attachments, click on untrusted links, or download software from unofficial sources."
      },
      {
        title: "Protecting Your Computer",
        notes: "Install antivirus software and keep it updated. Antivirus programs scan your computer for known threats and remove them. Popular options include Windows Defender (built into Windows 10 and 11), Avast, and Malwarebytes. Run a full system scan at least once a week.\n\nKeep your operating system and all software updated. Updates patch security vulnerabilities that hackers exploit. On Windows, enable automatic updates through the Settings menu. Do the same for your web browser and other frequently used software.\n\nUse a firewall to block unauthorized access to your network. Windows has a built-in firewall that should remain enabled. Be cautious when connecting to public Wi-Fi in places such as cafes and airports, as these networks are often unsecured. Avoid accessing banking or sensitive accounts on public Wi-Fi."
      },
      {
        title: "Creating Strong Passwords and Safe Online Habits",
        notes: "A strong password is the first line of defense for your accounts. A good password is at least eight characters long and includes uppercase and lowercase letters, numbers, and symbols. Avoid using your name, birthdate, or common words. Do not use the same password for multiple accounts — if one is compromised, all others become vulnerable.\n\nA password manager such as Bitwarden or LastPass can generate and store complex passwords securely so you do not need to remember all of them. Enable two-factor authentication (2FA) on important accounts. This requires a second verification step, such as a code sent to your phone, in addition to your password.\n\nPractice safe online habits. Think before clicking any link or downloading any file. Verify the sender's email address before responding to requests for personal information. Log out of accounts when using shared computers. Regularly review your social media privacy settings to control who can see your information."
      }
    ],
    keyPoints: [
      "Viruses, worms, ransomware, and spyware are common computer threats.",
      "Install and regularly update antivirus software.",
      "Keep your operating system and browsers updated to patch vulnerabilities.",
      "Use a firewall and be cautious on public Wi-Fi networks.",
      "Create strong, unique passwords for every account.",
      "Enable two-factor authentication for important accounts.",
      "Think before clicking links or downloading unknown files."
    ],
    practicalTask: "Check whether your computer has antivirus software installed and whether it is up to date. Open Windows Security or your antivirus program and run a quick scan. Write down the name of the antivirus program and the date of its last update.",
    assignment: "Write a one-page guide on cybersecurity for a family member who is new to computers. Explain what viruses are, how to create strong passwords, and three safe online habits they should follow. Use simple language appropriate for a beginner."
  }
];
