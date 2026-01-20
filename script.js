let btn=document.querySelector("#btn")
let content=document.querySelector("#content")
let voice=document.querySelector("#voice")
let mn=document.querySelector("#mohan");

let cgpaState = {
    calculating: false,
    semester: 0,
    subjects: [],
    currentSubject: 0
}

let semesterSubjects = {
    1: ["Engineering Mathematics-I", "Engineering Physics", "Engineering Chemistry", "Elements of Civil Engineering", "C Programming", "Engineering Graphics", "Physics Lab", "Chemistry Lab"],
    2: ["Engineering Mathematics-II", "Engineering Physics-II", "Engineering Chemistry-II", "Basic Electrical Engineering", "Mechanics of Materials", "Computer Concepts", "Electrical Lab", "Workshop Practice"],
    3: ["Engineering Mathematics-III", "Digital Logic Design", "Data Structures", "Computer Organization", "Discrete Mathematics", "Object Oriented Programming", "Data Structures Lab", "Digital Logic Lab"],
    4: ["Engineering Mathematics-IV", "Computer Networks", "Database Management Systems", "Operating Systems", "Design and Analysis of Algorithms", "Microprocessors", "DBMS Lab", "Networks Lab"],
    5: ["Software Engineering", "Computer Graphics", "Web Technologies", "Theory of Computation", "Compiler Design", "System Software", "Web Tech Lab", "Graphics Lab"],
    6: ["Cloud Computing", "Machine Learning", "Project Phase-1", "ML Lab", "Indian Knowledge System", "Tosko Automated System", "Water Conservation and Rain Water Harvesting", "Computer Vision"],
    7: ["Artificial Intelligence", "Information Security", "Mobile Application Development", "Project Phase-2", "Professional Ethics", "Elective-1", "Mobile App Lab", "AI Lab"],
    8: ["Big Data Analytics", "Internet of Things", "Project Work", "Internship", "Elective-2", "Elective-3", "Seminar", "Comprehensive Viva"]
}

let chatMode = false
let chatWelcomeShown = false
let chatMessages = document.querySelector('#chat-messages')
let chatInput = document.querySelector('#chat-input')
let sendBtn = document.querySelector('#send-btn')
let toggleChatBtn = document.querySelector('#toggle-chat')
let chatbot = document.querySelector('#chatbot')

// CGPA Calculator Elements
let cgpaModal = document.getElementById('cgpa-modal')
let closeCgpa = document.getElementById('close-cgpa')
let semesterSelect = document.getElementById('semester-select')
let subjectsTable = document.getElementById('subjects-table')
let subjectsBody = document.getElementById('subjects-body')
let calculateGpaBtn = document.getElementById('calculate-gpa')
let resultDiv = document.getElementById('result')

// CGPA Calculator Functions
closeCgpa.addEventListener('click', () => {
    cgpaModal.style.display = 'none'
    resultDiv.innerHTML = ''
})

semesterSelect.addEventListener('change', (e) => {
    let semester = e.target.value
    if(semester) {
        showSubjects(semester)
    }
})

function showSubjects(semester) {
    let subjects = semesterSubjects[semester]
    subjectsBody.innerHTML = ''
    
    subjects.forEach((subject, index) => {
        let row = document.createElement('tr')
        row.innerHTML = `
            <td>${subject}</td>
            <td><input type="number" id="marks-${index}" min="0" max="100" placeholder="Enter marks"></td>
        `
        subjectsBody.appendChild(row)
    })
    
    subjectsTable.style.display = 'block'
}

calculateGpaBtn.addEventListener('click', () => {
    let semester = semesterSelect.value
    let subjects = semesterSubjects[semester]
    let totalMarks = 0
    let validMarks = true
    
    for(let i = 0; i < subjects.length; i++) {
        let marksInput = document.getElementById(`marks-${i}`)
        let marks = parseFloat(marksInput.value)
        
        if(isNaN(marks) || marks < 0 || marks > 100) {
            validMarks = false
            break
        }
        totalMarks += marks
    }
    
    if(validMarks) {
        let percentage = (totalMarks / (subjects.length * 100)) * 100
        let gpa = (percentage / 10).toFixed(2)
        resultDiv.innerHTML = `
            <h4>Result for Semester ${semester}</h4>
            <p>Total Marks: ${totalMarks}/${subjects.length * 100}</p>
            <p>Percentage: ${percentage.toFixed(1)}%</p>
            <p>GPA: ${gpa}</p>
        `
    } else {
        resultDiv.innerHTML = '<p style="color: red;">Please enter valid marks (0-100) for all subjects</p>'
    }
})

cgpaModal.addEventListener('click', (e) => {
    if(e.target === cgpaModal) {
        cgpaModal.style.display = 'none'
    }
})

function addMessage(message, isUser = false) {
    let messageDiv = document.createElement('div')
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`
    messageDiv.textContent = message
    chatMessages.appendChild(messageDiv)
    chatMessages.scrollTop = chatMessages.scrollHeight
}

function processMessage(message) {
    if (chatMode) {
        addMessage(message, true)
        takeCommand(message.toLowerCase())
    }
}

toggleChatBtn.addEventListener('click', () => {
    chatMode = !chatMode
    if (chatMode) {
        chatbot.style.display = 'block'
        toggleChatBtn.textContent = '🎤'
        if (!chatWelcomeShown) {
            addMessage('Hello! I\'m Joe, your RIT assistant. How can I help you?')
            chatWelcomeShown = true
        }
    } else {
        chatbot.style.display = 'none'
        toggleChatBtn.textContent = '💬'
    }
})

sendBtn.addEventListener('click', () => {
    let message = chatInput.value.trim()
    if (message) {
        processMessage(message)
        chatInput.value = ''
    }
})

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendBtn.click()
    }
})

function speak(text){
    if (chatMode) {
        addMessage(text)
    } else {
        let text_speak=new SpeechSynthesisUtterance(text)
        text_speak.rate=1
        text_speak.pitch=1
        text_speak.volume=1
        text_speak.lang="en-US"
        window.speechSynthesis.speak(text_speak)
    }
}

function wishMe(){
    let day=new Date()
    let hours=day.getHours()
    if(hours>=0 && hours<12){
        speak("Good Morning Sir,Welcome to Rajeev Institute of Technology")
    }
    else if(hours>=12 && hours <16){
        speak("Good afternoon Sir")
    }else{
        speak("Good Evening Sir")
    }
}
window.addEventListener('load',()=>{
    wishMe()
})
let speechRecognition= window.SpeechRecognition || window.webkitSpeechRecognition 
let recognition =new speechRecognition();
recognition.onresult=(event)=>{
    let currentIndex=event.resultIndex;
    let transcript=event.results[currentIndex][0].transcript;
    content.innerText=transcript
   takeCommand(transcript.toLowerCase())
}
 btn.addEventListener("click",()=>{
                recognition.start()
                voice.style.display="block"
                btn.style.display="none"
            })
   function takeCommand(message){
   voice.style.display="none"
    btn.style.display="flex"
    if(message.includes("hello.  ")||message.includes("hi ")){
        speak("hello sir,what can i help you?")
    }
    else if(message.includes("who are you")|| message.includes("what is your name")){
        speak("i'm Personal Assistent of RIT ");
    }
    else if(message.includes("open youtube")){
        speak("opening youtube...")
        window.open("https://youtube.com/","_blank");
    }
    else if(message.includes("open google")){
        speak("opening google...");
        window.open("https://google.com/","_blank")
    }else if(message.includes("open facebook")){
        speak("opening facebook...");
        window.open("https://facebook.com/","_blank");
    }else if(message.includes("open instagram")){
        speak("opening instagram...");
        window.open("https://instagram.com/","_blank");
    }else if(message.includes("open calculator")){
        speak("opening calculator..");
        window.open("calculator://");
    }else if(message.includes("open whatsapp")){
        speak("opening whatsapp..");
        window.open("whatsapp://");
    }else if(message.includes("what is the time")){
      let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
      speak(time)
    }else if(message.includes(" timetable")){
        if (chatMode) {
            speak("VTU exam timetable is available. Regular classes are from 9 AM to 5 PM. For detailed exam schedule, please check the official VTU website or college notice board.");
        } else {
            speak("opening..");
            window.open("https://github.com/shreekanth09/anolog_clock_using-css-html-js-/blob/main/VTU%20exam%20Timetable.pdf");
        }
     }
    else if(message.includes("information")){
        if (!chatMode) window.open("https://en.wikipedia.org/wiki/Rajeev_Institute_of_Technology");
        speak("RIT is a private technical co-educational engineering college located in Hassan, Karnataka. It is one of the renowned and reputed Institution among the four Engineering colleges in Hassan City");
    } else if(message.includes("what programs ")){
        speak("The CSE Department offers:Bachelor of Engineering (B.E.) in Computer Science and Engineering: Established in 2008 with an intake of 60 students, increased to 120 from the 2014-15 academic year.");
    }else if(message.includes("what facilities")){
        speak("The department provides:Well-equipped Laboratories: For various computing needs.Library Access: A spacious library with a seating capacity for 150 students, housing over 12,000 volumes and numerous national and international journals.Wi-Fi Enabled Campus: Ensuring internet access throughout.Separate Hostels: For boys and girls, with adequate capacity and facilities");
    }else if(message.includes("who is the founder")){
        speak("Dr. V. Rajeev from Hassan district, founded the Rajeev Institute of Technology (RIT) in 2008 under the Rajeev Education Trust");
    }else if((message.includes("principle"))||(message.includes("principal"))){
        speak("Dr. mahesh P K")
    }else if(message.includes("who is ")){
        if (!chatMode) window.open("https://rithassan.ac.in/?s=Arjun+sir");
       speak("Dr. Arjun B C serves as the Head of the Department (HOD) Computer Science and Engineering at Rajeev Institute of Technology (RIT), Hassan.")
    }else if((message.includes("locate"))||(message.includes("located"))){
        if (!chatMode) window.open("https://www.google.com/search?q=where%20is%20the%20rajeev%20institute%20of%20technology%20locate?")
        speak("Rajeev Institute of Technology is located in Industrial Area, B-M Bypass Road, Hassan, Karnataka")
    }else if((message.includes("which companies visit"))||(message.includes("what company "))){
        if (!chatMode) window.open("https://www.google.com/search?sca_esv=233a6ef0dcf8d024&rlz=1C1JJTC_enIN1094IN1103&q=campus+companies&udm=2&fbs=AEQNm0Aa4sjWe7Rqy32pFwRj0UkWd8nbOJfsBGGB5IQQO6L3JxdWbs3CkcdlHyEbrNaWhousA6g1P-W7aLn7k_lr4XDtWs7W5tBNejPwIJwUJ16r3jzyqWhg1a39ls4ML3z8pj-Ufp_krMxaJJ4-Mn3vRNfm_coqdrdQ024V3JNK6dad_yTSycrdX1pp0iJH4mG2gyqg_RuszK4V-HMOSu1vGet8w8jt3Q&sa=X&ved=2ahUKEwjnmOCRhbOKAxXDwzgGHZugLkAQtKgLegQIFBAB&biw=1280&bih=585&dpr=1.5")
        speak("Companies like TCS, Wipro, Infosys, Cognizant, Capgemini, Mindtree, HCL, and Continental visit the campus for placements.")
    }else if((message.includes("faculty"))|| (message.includes("faculties"))){
        if (chatMode) {
            speak("CSE Department Faculty: Dr. Arjun B C (HOD), Prof. Mahesh P K (Principal), and other experienced faculty members specializing in various computer science domains including AI, ML, Web Development, and Software Engineering.");
        } else {
            speak("here are the faculty members of cse department");
            open("/faculty.png");
        }
    } else if(message.includes("can you")){
        if (chatMode) {
            speak("I can help you with RIT information, CGPA calculation, college timings, faculty details, placement companies, facilities, programs offered, and much more. Just ask me anything about RIT!");
        } else {
            speak("here is the information")
            open("/mohan.pdf");
        }
    } else if(message.includes("show")){
        if (chatMode) {
            speak("I can provide information about RIT facilities, programs, faculty, placements, and more. What specific information would you like to know?");
        } else {
            speak("here is the information")
            open("/hem.pdf");
        }
    }else if((message.includes("language"))||(message.includes("languages"))){
        speak(" Students are trained in:Fundamental languages: C, C++, and Python.Advanced languages: Java, R, and Go.Web technologies: HTML, CSS, JavaScript, and React ");
    } else if(message.includes("affiliated ")){
        speak("Yes, RIT is affiliated with Visvesvaraya Technological University (VTU).")
    }

    else if(message.includes("what events ")){
        speak("the department organizes:Coding competitions and hackathonsGuest lectures by industry expertsWorkshops on emerging technologies like AI, ML, and cybersecurity")
     }else if(message.includes("college timings")){
        speak("its 9 AM to 5 P M");
     }else if((message.includes("semister"))|| (message.includes("sem"))){
        if (chatMode) {
            speak("Current semester subjects include: Computer Networks, Database Management Systems, Software Engineering, Web Technologies, Machine Learning, and Compiler Design. Each subject is taught by experienced faculty members.");
        } else {
            speak("here are the fifth sem current lecturers")
            open("/fifth.jpeg");
        }
     }
    else if(message.includes("cgpa") || message.includes("calculate cgpa")){
        document.getElementById('cgpa-modal').style.display = 'flex'
        speak("CGPA calculator opened. Please select semester and enter marks.")
    }else if(cgpaState.calculating && cgpaState.semester === 0){
        let semesters = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth"]
        let semesterIndex = semesters.findIndex(sem => message.includes(sem))
        
        if(semesterIndex !== -1){
            cgpaState.semester = semesterIndex + 1
            cgpaState.currentSubject = 0
            let subjectName = semesterSubjects[cgpaState.semester] ? semesterSubjects[cgpaState.semester][0] : "Subject 1"
            speak(`Enter marks for ${subjectName}. Say the marks out of 100`)
        } else if(message.includes("1") || message.includes("one")){
            cgpaState.semester = 1
            cgpaState.currentSubject = 0
            speak(`Enter marks for ${semesterSubjects[1][0]}. Say the marks out of 100`)
        } else if(message.includes("2") || message.includes("two")){
            cgpaState.semester = 2
            cgpaState.currentSubject = 0
            speak(`Enter marks for ${semesterSubjects[2][0]}. Say the marks out of 100`)
        } else if(message.includes("3") || message.includes("three")){
            cgpaState.semester = 3
            cgpaState.currentSubject = 0
            speak(`Enter marks for ${semesterSubjects[3][0]}. Say the marks out of 100`)
        } else if(message.includes("4") || message.includes("four")){
            cgpaState.semester = 4
            cgpaState.currentSubject = 0
            speak(`Enter marks for ${semesterSubjects[4][0]}. Say the marks out of 100`)
        } else if(message.includes("5") || message.includes("five")){
            cgpaState.semester = 5
            cgpaState.currentSubject = 0
            speak(`Enter marks for ${semesterSubjects[5][0]}. Say the marks out of 100`)
        } else if(message.includes("6") || message.includes("six") || message.includes("sixth")){
            cgpaState.semester = 6
            cgpaState.currentSubject = 0
            speak(`Enter marks for ${semesterSubjects[6][0]}. Say the marks out of 100`)
        } else if(message.includes("7") || message.includes("seven") || message.includes("seventh")){
            cgpaState.semester = 7
            cgpaState.currentSubject = 0
            speak(`Enter marks for ${semesterSubjects[7][0]}. Say the marks out of 100`)
        } else if(message.includes("8") || message.includes("eight") || message.includes("eighth")){
            cgpaState.semester = 8
            cgpaState.currentSubject = 0
            speak(`Enter marks for ${semesterSubjects[8][0]}. Say the marks out of 100`)
        } else if(message.includes("cancel") || message.includes("stop") || message.includes("exit")){
            cgpaState.calculating = false
            cgpaState.semester = 0
            cgpaState.subjects = []
            cgpaState.currentSubject = 0
            speak("CGPA calculation cancelled. How can I help you?")
        } else {
            speak("Please say a valid semester like first, second, third, fourth, fifth, sixth, seventh, eighth, or numbers 1 to 8. Say cancel to stop.")
        }
    }else if(cgpaState.calculating && cgpaState.semester > 0){
        let marks = parseFloat(message.trim())
        if(!isNaN(marks) && marks >= 0 && marks <= 100){
            cgpaState.subjects.push(marks)
            cgpaState.currentSubject++
            if(cgpaState.currentSubject < 8){
                let subjectName = semesterSubjects[cgpaState.semester][cgpaState.currentSubject]
                speak(`Enter marks for ${subjectName}`)
            } else {
                let totalMarks = cgpaState.subjects.reduce((sum, mark) => sum + mark, 0)
                let percentage = (totalMarks / 800) * 100
                let gpa = (percentage / 10).toFixed(2)
                speak(`Your semester ${cgpaState.semester} GPA is ${gpa} with ${percentage.toFixed(1)} percent`)
                cgpaState.calculating = false
                cgpaState.subjects = []
                cgpaState.currentSubject = 0
                cgpaState.semester = 0
            }
        } else if(message.includes("cancel") || message.includes("stop")){
            cgpaState.calculating = false
            cgpaState.semester = 0
            cgpaState.subjects = []
            cgpaState.currentSubject = 0
            speak("CGPA calculation cancelled")
        } else {
            speak("Please enter valid marks between 0 and 100, or say cancel to stop")
        }
    }else if(message.includes("date")){
        let date=new Date().toLocaleString(undefined,{day:"numeric",month:"short"})
        speak(date)
    }else if(!cgpaState.calculating){
        let finalText="this is what i found on internet regarding" + message.replace("","") || message.replace("","")
        speak(finalText)
        window.open(`https://www.google.com/search?q=${message.replace("","")}`,"_blank")
    }

}