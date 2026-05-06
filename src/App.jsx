import { useState } from "react";

/*
═══════════════════════════════════════════════════════════════
  CSCI 272 - FINAL EXAM STUDY GUIDE
  ONLY WHAT'S IN THE FINAL REVIEW PDF • NOTHING EXTRA
  Built for: total beginners under exam-time pressure.

  Final Exam Coverage (per Prof. Avijit Roy's review handout):
    • Lesson 6  — String Streams (istringstream + ostringstream)
    • Lesson 7  — File I/O (ofstream, ifstream, while-read idiom, modes)
    • Lesson 8  — Advanced Classes (ctor/dtor, this, Rule of 3, static, dot vs arrow)
    • Lesson 9  — Operator Overloading (binary, unary, stream <</>>)
    • Lesson 10 — Inheritance (base/derived, access, constructor order)
    • Lesson 11 — Polymorphism (virtual, override, runtime vs compile-time)

  Plus the 4 things the PDF demands you can DO in 20 minutes:
    ⏱️ Coding Drills — Class+ctor+method, Inheritance, Operator+, File I/O
       (each one is a timed, exam-replica problem with a target time)

  Lessons 1-5 covered in midterms — included as a "Prerequisites
  Crash Course" topic, since the final BUILDS on them.

  Built on cognitive-science principles proven to work for
  programmers in training:
    ✓ Active Recall          (predict BEFORE you peek)
    ✓ Spaced Repetition      (the "mastered" tracker)
    ✓ Interleaving           (Mixed Practice mode)
    ✓ Elaborative "Why?"     (Self-Explain prompts on every exercise)
    ✓ Testing Effect         (every concept ships with an exercise)
    ✓ Feynman Technique      (analogies + explain-it-simply)
    ✓ Code Tracing           (predict output without a compiler)

  Study Modes:
    📖 Learn by Topic      — work through one concept at a time
    🚀 Practice Everything — interleaved drill of every exercise
    🔄 Mixed Practice      — random concept, exam-like surprise
    💪 Challenge Mode      — the hardest exercises only
    🔥 Cram Mode           — exam-favorite topics, in priority order
    📋 Cheat Sheet         — every memory aid in one place
═══════════════════════════════════════════════════════════════
*/

/*
═══════════════════════════════════════════════════════════════
  📑 FILE LAYOUT (matches the Final Review PDF order)
═══════════════════════════════════════════════════════════════

  PART A — STUDY DATA  (the `TOPICS` object below)
    🧠  How To Study  ............................ meta / learning science
    🧱  Prerequisites Crash Course  .............. Lessons 1–5 recap
    📝  SECTION 1 — String Streams  .............. Lesson 6   (PDF §1)
    📁  SECTION 2 — File I/O  .................... Lesson 7   (PDF §2)
    🧬  SECTION 3 — Advanced Classes  ............ Lesson 8   (PDF §3)
    🎭  SECTION 4 — Operator Overloading  ........ Lesson 9   (PDF §4)
    🌳  SECTION 5 — Inheritance  ................. Lesson 10  (PDF §5)
    🦎  SECTION 6 — Polymorphism  ................ Lesson 11  (PDF §6)
    ❓  SECTION 7 — Concept Questions  ........... PDF §7  (8 short-answers)
    🔬  SECTION 8 — Code Tracing Practice  ....... PDF §8  (predict output)
    🎯  SECTION 9 — Coding Practice Problems  .... PDF §9  (5 build problems)
    ⏱️  SECTION 10 — In-Class Coding Prep  ....... PDF §10 (20-min strategy)

  PART B — CODE-CHECKING HELPERS
    stripCommentsAndStrings, requiredConceptsFor, checkCodeConcepts,
    getPriorityTopics  — used to grade in-app exercises.

  PART C — REACT COMPONENT  (CompleteStudyGuide)
    Renders six modes: menu, topic-select, concept-select, learn,
    exam-cram, cheat-sheet.

═══════════════════════════════════════════════════════════════
*/


// ╔═════════════════════════════════════════════════════════════════╗
// ║                                                                 ║
// ║   PART A — STUDY DATA                                           ║
// ║   Every topic, concept, exercise, and memory aid lives here.    ║
// ║   Section banners below mirror the Final Review PDF's order.    ║
// ║                                                                 ║
// ╚═════════════════════════════════════════════════════════════════╝

const TOPICS = {
  learningScience: {
    id: "learningScience",
    name: "How To Study (Read This First!)",
    icon: "🧠",
    color: "#dc2626",
    subtitle: "Scientific learning techniques for programmers",
    concepts: [
      {
        id: "study-techniques",
        name: "The 6 Techniques That Actually Work",
        difficulty: "beginner",

        concept: `Most students study by RE-READING notes and HIGHLIGHTING.
Decades of cognitive science research show this is one of the
LEAST effective methods. It feels productive but isn't.

This guide is built around the 6 techniques that ARE proven
to work. Each mode in this app uses them. Here's why:

═══════════════════════════════════════════════════════════
1️⃣  ACTIVE RECALL (the #1 most powerful technique)
═══════════════════════════════════════════════════════════

WHAT: Force your brain to RETRIEVE information without looking.
NOT: Re-reading notes and going "yeah I get it."

HOW IN THIS APP:
  • Every "Hide Solution" button → that's active recall
  • Every code-tracing exercise → predict BEFORE checking
  • The "Self-Explain" questions after each exercise

PROGRAMMER VERSION: Close the book and try to write the code
from scratch. Get it wrong. THEN look. The 'getting it wrong'
is what builds memory.

═══════════════════════════════════════════════════════════
2️⃣  SPACED REPETITION
═══════════════════════════════════════════════════════════

WHAT: Review material at increasing intervals (1 day, 3 days,
      7 days, 14 days). Beats massed cramming every time.

HOW IN THIS APP:
  • The "Mastered" toggle on each concept
  • "Cram Mode" prioritizes what you haven't mastered

PROGRAMMER VERSION: Don't re-do the same exercise back-to-back.
Spread your practice across days. Today: virtual functions.
Tomorrow: virtual functions again, but as part of a full
polymorphism problem.

═══════════════════════════════════════════════════════════
3️⃣  INTERLEAVING
═══════════════════════════════════════════════════════════

WHAT: Mix different topics in the same study session.
NOT: Do 20 inheritance problems then 20 polymorphism problems.

HOW IN THIS APP:
  • "Mixed Practice" mode randomizes topics
  • The "Challenge" mode mixes difficulty levels

PROGRAMMER VERSION: A REAL exam mixes topics. So practice
that way. Do 1 stream problem, 1 file problem, 1 inheritance
problem. Your brain learns to RECOGNIZE which technique to use.

═══════════════════════════════════════════════════════════
4️⃣  ELABORATIVE INTERROGATION (asking "why?")
═══════════════════════════════════════════════════════════

WHAT: Don't just memorize facts. Ask WHY each fact is true.
Connect new info to things you already know.

HOW IN THIS APP:
  • Every concept has a "Real-World Analogy"
  • "Self-Explain" prompts ask WHY, not WHAT

PROGRAMMER VERSION: When you learn that operator<< must be
a non-member function, ask: "Why? Because the left operand
is cout, not my class. If I made it a member, the left side
would have to be MyClass, not cout." That's elaboration —
and now you'll never forget it.

═══════════════════════════════════════════════════════════
5️⃣  THE TESTING EFFECT
═══════════════════════════════════════════════════════════

WHAT: Taking a test on material BEFORE you fully know it
makes you learn it better than re-reading.

HOW IN THIS APP:
  • Every exercise tests you BEFORE the solution is shown
  • Code-tracing exercises = mini self-tests

PROGRAMMER VERSION: Don't read all the lessons then test.
Test from day one. Be wrong a lot. The struggle IS the
learning.

═══════════════════════════════════════════════════════════
6️⃣  THE FEYNMAN TECHNIQUE
═══════════════════════════════════════════════════════════

WHAT: If you can't explain a concept simply, you don't
understand it. Pretend you're teaching it to a 12-year-old.

HOW IN THIS APP:
  • Every concept has a simple analogy you can copy
  • Self-Explain prompts force you to articulate

PROGRAMMER VERSION: Try explaining "virtual function" to your
roommate (or your rubber duck). When you trip over a word, that's
the gap in your understanding. Go fix THAT, not other stuff.`,

        realWorldAnalogy: `🏋️ THE GYM ANALOGY:
Re-reading notes = watching workout videos on YouTube.
Active recall   = actually lifting the weights.

Both feel like "doing fitness stuff." Only one builds muscle.

The DIFFICULTY of recalling something is what makes it stick.
If studying feels EASY, you're probably not learning.
If studying feels HARD but doable, you're in the sweet spot.

🚨 If it feels EASY → you're probably re-reading. Switch
   to active recall NOW.`,

        commonMistakes: [
          "❌ 'I'll just re-read the textbook' — least effective study method",
          "❌ Highlighting everything yellow — feels productive, builds nothing",
          "❌ Studying one topic for 4 hours straight — diminishing returns after 90 min",
          "❌ Looking at the solution BEFORE attempting → you trick your brain into thinking it 'knew it'",
          "❌ Cramming the night before — works for one exam, never for cumulative finals",
          "⚠️ Confusing FAMILIARITY with KNOWING — recognizing code ≠ being able to write it"
        ],

        memoryAid: `🎯 THE 5-MINUTE STUDY CHECK:

After studying anything, ask yourself:
   1. Could I explain this WITHOUT my notes? (Active Recall)
   2. Could I write a code example from scratch? (Testing)
   3. Could I explain it to a non-programmer? (Feynman)
   4. Why is this true? Why does it matter? (Elaboration)
   5. When would I need this on the exam? (Application)

If you say YES to all 5 → mark it Mastered.
If you say NO to ANY → restart. You're not done yet.

🎯 THE 25/5 RULE (Pomodoro for programmers):
   25 min: focused practice on ONE concept
    5 min: break (stand up, look away from screen)
   Repeat 3-4 times, then take a 30-min break.

A focused 90 minutes beats a distracted 4 hours.`,

        exercises: [
          {
            type: "build",
            title: "Set Up Your Study Plan",
            learningGoal: "Apply learning science to your final exam prep",

            description: `Before any code, plan your study attack.

TASK: In the editor below, fill in YOUR personal study plan
for this final exam. (No grading — this is for you.)

Then click "Start Studying" and head to Cram Mode.`,

            starter: `/* MY FINAL EXAM STUDY PLAN
   =========================
   
   Days until exam: ____
   
   Topics I'm SHAKY on (be honest):
   - 
   - 
   - 
   
   Topics I'm CONFIDENT on:
   - 
   - 
   
   My daily plan (use spaced repetition + interleaving):
   Day 1:  Active recall on shaky topic #1 + 1 confident topic
   Day 2:  Mixed practice (3 different topics)
   Day 3:  Trace 5 code snippets with no compiler
   Day 4:  Re-do shaky topic #1 from memory
   Day 5:  Mixed practice (rotate topics)
   Day 6:  Full mock test (Mixed Practice mode in this app)
   Day 7:  Light review of memory aids only
   
   ANTI-PROCRASTINATION RULE:
   I will use the 25/5 Pomodoro timer.
   I will not look at solutions until I have ATTEMPTED.
   I will mark topics "Mastered" only when I can explain
   them WITHOUT looking.
*/

#include <iostream>
using namespace std;
int main() {
    cout << "Plan locked in. Let's study!" << endl;
    return 0;
}`,

            solution: `/* SAMPLE STUDY PLAN (YOURS WILL DIFFER)
   ======================================
   
   The point isn't this exact plan. The point is HAVING one.
   
   THE NON-NEGOTIABLES:
   1. Active recall daily (no passive re-reading)
   2. Spread topics across days (spacing > cramming)
   3. Mix topics in each session (interleaving)
   4. Predict before checking (testing effect)
   5. Explain out loud (Feynman)
   
   WHAT TO PRIORITIZE FOR THIS EXAM:
   • Polymorphism (Lesson 11) - virtual + override + Base*
   • Inheritance (Lesson 10) - constructor order, access
   • Operator overloading (Lesson 9) - <<, >>, +, -
   • Rule of Three (Lesson 8) - dynamic memory crashes
   • File I/O patterns (Lesson 7) - while(file >> x)
   • String streams (Lesson 6) - validation pattern
*/

#include <iostream>
using namespace std;
int main() {
    cout << "Plan locked in. Let's study!" << endl;
    return 0;
}`,

            selfExplain: [
              "Why does spacing your study across days work better than cramming?",
              "Which technique are you LEAST likely to actually do? (Be honest — that's your weakness.)",
              "How will you know if you've actually mastered a topic vs just feel familiar with it?"
            ],

            expected: "Plan locked in. Let's study!"
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  📚 PREREQUISITES — Lessons 1-5 (Crash Course)
  //  Not in the final review PDF directly, but Lesson 6+ depends on this.
  //  Skip if comfortable with: variables, loops, functions, basic classes.
  // ═══════════════════════════════════════════════════════════════════
  prerequisites: {
    id: "prerequisites",
    name: "Prerequisites Crash Course",
    icon: "🧱",
    color: "#64748b",
    subtitle: "Lessons 1-5 in passing - what you NEED before Lesson 6+",
    concepts: [
      {
        id: "prereq-survival-kit",
        name: "C++ Survival Kit (For Total Beginners)",
        difficulty: "beginner",

        concept: `🚨 READ THIS FIRST IF YOU'RE NEW TO C++ 🚨

Your professor said Lessons 1-5 are "mentioned in passing" because
they were already tested in midterms. But you can't pass the FINAL
without them. This page is your survival kit.

Spend 15-20 minutes here. If any of this feels alien, STOP and
work through it before tackling Lesson 6+.

═══════════════════════════════════════════════════════════
1) THE ANATOMY OF A C++ PROGRAM
═══════════════════════════════════════════════════════════

   #include <iostream>     ← brings in cout/cin
   using namespace std;    ← so we can write 'cout' not 'std::cout'

   int main() {            ← every program starts here
       cout << "Hi!";      ← print to screen
       return 0;           ← tell OS "ran ok"
   }

EVERY program you write follows this skeleton.

═══════════════════════════════════════════════════════════
2) VARIABLES & TYPES (the data you work with)
═══════════════════════════════════════════════════════════

   int      age = 20;            // whole numbers
   double   gpa = 3.75;          // decimal numbers
   char     grade = 'A';         // single character (single quotes!)
   string   name = "Avijit";     // text (need #include <string>)
   bool     passed = true;       // true / false

═══════════════════════════════════════════════════════════
3) INPUT & OUTPUT
═══════════════════════════════════════════════════════════

   cout << "Enter age: ";        // << means "send INTO" cout
   cin  >> age;                  // >> means "extract FROM" cin

═══════════════════════════════════════════════════════════
4) IF / ELSE & LOOPS
═══════════════════════════════════════════════════════════

   if (score >= 60) cout << "Pass";
   else             cout << "Fail";

   for (int i = 0; i < 5; i++)   // run 5 times
       cout << i;

   while (x > 0)                 // run while condition true
       x--;

═══════════════════════════════════════════════════════════
5) FUNCTIONS (Lesson 1) — quick refresher
═══════════════════════════════════════════════════════════

   int add(int a, int b) {       // returns int, takes two ints
       return a + b;
   }

   PASS BY VALUE:     void f(int x)    → copy made, original safe
   PASS BY REFERENCE: void f(int& x)   → original CAN be changed
   PASS BY POINTER:   void f(int* x)   → like reference, but with *

═══════════════════════════════════════════════════════════
6) ARRAYS, VECTORS, STRINGS (Lessons 2, 4, 5) — quick refresher
═══════════════════════════════════════════════════════════

   int    nums[5] = {1,2,3,4,5};       // FIXED-SIZE array
   vector<int> v = {1,2,3};             // GROWABLE array, push_back to add
   string s = "hello";                  // text, s.length(), s[0], s.find()

═══════════════════════════════════════════════════════════
7) POINTERS (Lesson 3) — the scariest topic, simply
═══════════════════════════════════════════════════════════

   int  x  = 10;
   int* p  = &x;     // p HOLDS THE ADDRESS of x
   *p = 99;          // change x THROUGH the pointer
   cout << x;        // 99

   new / delete  → allocate / free memory on the heap
   int* arr = new int[10];   // make space for 10 ints
   delete[] arr;             // ALWAYS pair new[] with delete[]

═══════════════════════════════════════════════════════════
8) BASIC CLASSES (Lesson 5) — what you'll build on in Lesson 8+
═══════════════════════════════════════════════════════════

   class Student {
   private:                     // hidden from outside
       string name;
       int    id;
   public:                      // accessible everywhere
       Student(string n, int i) { name = n; id = i; }   // constructor
       void display() { cout << name << " " << id; }
   };

   Student s("Avijit", 101);   // create object
   s.display();                 // call method

If anything in here is fuzzy, click "Practice Now" below before
moving on. Lessons 6-11 will assume you can do all of the above
in your sleep.`,

        realWorldAnalogy: `🏗️ BUILDING A HOUSE:
Lessons 1-5 are the foundation, framing, and plumbing.
Lessons 6-11 are the rooms, decor, and smart home features.

You don't have to LOVE the foundation to enjoy the house —
but if the foundation is cracked, the whole thing falls down.

The final exam tests the rooms (Lessons 6-11) but the rooms
sit on top of the foundation. So we make sure your foundation
isn't cracked, then we move on.`,

        commonMistakes: [
          "❌ Skipping this section because 'it's just review' — then getting stuck on Lesson 8",
          "❌ Confusing = (assignment) with == (comparison)",
          "❌ Forgetting #include <string> when using string",
          "❌ Mixing up int x; (declaration) with int x = 5; (initialization)",
          "❌ Calling array[5] on int arr[5] — VALID indices are 0..4!",
          "⚠️ Not knowing pass-by-reference vs pass-by-value will haunt you in Lesson 8 (Rule of Three)"
        ],

        memoryAid: `🎯 THE FIVE THINGS YOU MUST KNOW COLD BEFORE LESSON 6:

   1. cin >> x  vs  cout << x         (>> reads, << writes)
   2. int& x  vs  int* x  vs  int x   (ref, ptr, value)
   3. new T  pairs with  delete       (always!)
   4. class { private: ... public: ... };  with constructor
   5. for/while loop syntax + array indexing 0..n-1

If you can write a Student class with a constructor and a
display() method WITHOUT looking anything up — you're ready.`,

        exercises: [
          {
            type: "build",
            title: "The 'Am I Ready?' Self-Test",
            learningGoal: "Confirm you have the prerequisites for Lesson 6+",

            description: `Build a tiny Student class to prove you have the basics.

TASK:
1. Create a class Student with private members:
     string name;
     int    id;
2. Add a constructor that takes name and id.
3. Add a display() method that prints "ID 101: Avijit".
4. In main, create one Student and call display().

If you can do this WITHOUT peeking at the solution, you're
ready for Lessons 6-11. If not, that's totally fine — work
through the solution carefully, then redo it from memory.`,

            scaffold: [
              "Class keyword, then name, then { ... };  (semicolon at end!)",
              "private: members hidden, public: accessible",
              "Constructor name = class name, no return type",
              "Use 'this->name = name;' or different parameter names"
            ],

            starter: `#include <iostream>
#include <string>
using namespace std;

// TODO: Build the Student class here


int main() {
    Student s("Avijit", 101);
    s.display();   // expected: ID 101: Avijit
    return 0;
}`,

            solution: `#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    string name;
    int    id;
public:
    Student(string n, int i) {
        name = n;
        id   = i;
    }
    void display() {
        cout << "ID " << id << ": " << name;
    }
};

int main() {
    Student s("Avijit", 101);
    s.display();
    return 0;
}`,

            selfExplain: [
              "Why is the constructor's name exactly 'Student'?",
              "Why are name and id under 'private'?",
              "What does the semicolon after the closing } do?",
              "Why does s.display() work but not name = 'X' from outside?"
            ],

            expected: "ID 101: Avijit"
          }
        ]
      },

      {
        id: "prereq-debugging-mindset",
        name: "How to Read Code Like a Programmer",
        difficulty: "beginner",

        concept: `THE SINGLE MOST IMPORTANT EXAM SKILL:
Reading code and predicting its output WITHOUT a compiler.

Your professor explicitly said: "Code Analysis (No Compiler)
— Predict output, Identify logic issues."

Here's the technique pros use. It's called TRACE TABLES.

═══════════════════════════════════════════════════════════
THE 4-STEP TRACE METHOD
═══════════════════════════════════════════════════════════

Step 1️⃣  WALK through the code line by line, top to bottom.
        Don't skip anything. Don't read ahead.

Step 2️⃣  KEEP A TABLE of every variable's current value.
        Every time a value changes, cross out the old, write new.

Step 3️⃣  EVERY TIME you see cout, write what gets printed
        on a separate "OUTPUT" line.

Step 4️⃣  WHEN A FUNCTION IS CALLED, draw a new mini-table
        for the function's parameters and locals. When the
        function returns, throw away that table.

═══════════════════════════════════════════════════════════
EXAMPLE — try it before reading the trace below
═══════════════════════════════════════════════════════════

   void mystery(int& a, int b) {
       a = a + b;
       b = b + 10;
   }

   int main() {
       int x = 5, y = 3;
       mystery(x, y);
       cout << x << " " << y;
       return 0;
   }

THE TRACE:
   main:    x=5,  y=3
   call mystery(x, y):
     mystery:  a refers to x (REFERENCE!),  b=3 (a copy)
     a = a + b      → x is now 8, b becomes 3+10=13
     (mystery returns, b is thrown away)
   main:    x=8,  y=3
   cout << x << " " << y    →  OUTPUT: "8 3"

The key insight: a was a REFERENCE so changes to it changed x.
But b was a COPY so changes to it never touched y.

THIS is the kind of question your final exam will ask.`,

        realWorldAnalogy: `🎬 BEING THE CPU:
The CPU doesn't read your code top-to-bottom and "understand"
what you mean. It executes ONE instruction at a time, updating
memory as it goes.

Tracing code = pretending YOU are the CPU. Slow, mechanical,
boring — and that's exactly the point. Don't try to be clever.
Just walk it line by line.

It feels stupid. It's the most powerful debugging skill on Earth.`,

        commonMistakes: [
          "❌ Reading the code 'all at once' and guessing the answer — wrong every time",
          "❌ Not noticing & (reference) vs no & (copy) in parameters",
          "❌ Forgetting that constructors run automatically when objects are created",
          "❌ Forgetting that destructors run when objects go out of scope",
          "❌ Not tracking what's in memory vs what's in a function call",
          "⚠️ For Lesson 10/11: forgetting that BASE constructor runs BEFORE derived constructor"
        ],

        memoryAid: `🎯 THE TRACE TABLE TEMPLATE:

   ┌─────────┬───────┬───────┬────────┐
   │ line    │  x    │  y    │ OUTPUT │
   ├─────────┼───────┼───────┼────────┤
   │ int x=5 │  5    │   ?   │        │
   │ int y=3 │  5    │   3   │        │
   │ ...     │  ...  │  ...  │  ...   │
   └─────────┴───────┴───────┴────────┘

   Update one cell at a time. Never skip a line.

🎯 THE 3 WORST TRACE TRAPS (memorize these):
   1. & in parameter = changes the original
   2. Constructors fire on object creation
   3. In inheritance: BASE → DERIVED constructor order`,

        exercises: [
          {
            type: "trace",
            title: "Predict the Output (Reference vs Value)",
            learningGoal: "Practice the trace technique on a Lesson-1 reference question",

            description: `WITHOUT running this, predict what gets printed.
Use the trace-table technique. Type your predicted output
in the 'starter' box (just the printed text, nothing else).

CODE:
   void change(int& a, int b) {
       a = 100;
       b = 200;
   }
   int main() {
       int x = 1, y = 2;
       change(x, y);
       cout << x << " " << y << endl;
       return 0;
   }`,

            starter: `// Type your predicted output below as a comment:
// PREDICTION: ___ ___

// Then write the actual program and check (mentally — no compiler!):
#include <iostream>
using namespace std;

void change(int& a, int b) {
    a = 100;
    b = 200;
}

int main() {
    int x = 1, y = 2;
    change(x, y);
    cout << x << " " << y << endl;
    return 0;
}`,

            solution: `// PREDICTION: 100 2
//
// WHY:
//   a is a REFERENCE to x → a = 100 actually sets x = 100
//   b is a COPY of y      → b = 200 changes the local b only
//                           y stays at 2
//
// So output: 100 2

#include <iostream>
using namespace std;

void change(int& a, int b) {
    a = 100;
    b = 200;
}

int main() {
    int x = 1, y = 2;
    change(x, y);
    cout << x << " " << y << endl;
    return 0;
}`,

            selfExplain: [
              "If we removed the & from int& a, what would the output become?",
              "If we added & to int b (making it int& b), what would output be?",
              "Could you draw a memory diagram showing x, y, a, b?"
            ],

            expected: "100 2"
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  📝 SECTION 1 — STRING STREAMS  (Lesson 6, PDF §1)
  //
  //  Key Concepts:
  //    • istringstream → treats a string like cin (extract values)
  //    • ostringstream → writes data into a string (format before save)
  //    • Header required: <sstream>
  //
  //  Why it matters:
  //    • Prevents crashes from bad input
  //    • Helps validate user input before using it
  //
  //  Common Mistakes:
  //    ⚠️ Forgetting <sstream>
  //    ⚠️ Assuming input is always valid
  // ═══════════════════════════════════════════════════════════════════
  stringStreams: {
    id: "stringStreams",
    name: "String Streams",
    icon: "📝",
    color: "#a855f7",
    subtitle: "In-memory I/O - Lesson 6",
    concepts: [
      {
        id: "sstream-basics",
        name: "String Streams: istringstream + ostringstream",
        difficulty: "beginner",

        concept: `String streams = stream I/O on STRINGS in memory.
Same syntax as cin/cout, but the data lives in a string.

Header you MUST include: #include <sstream>

═══════════════════════════════════════════════════════════
TWO CLASSES — one for input, one for output
═══════════════════════════════════════════════════════════

   istringstream  →  treats a string like INPUT  (like cin)
                     used to EXTRACT values out of a string

   ostringstream  →  treats a string like OUTPUT (like cout)
                     used to BUILD a string from values

Memory hook: the FIRST letter tells you the direction.
   "i" = input  = read FROM the string
   "o" = output = write INTO a string

═══════════════════════════════════════════════════════════
PATTERN 1 — istringstream (string → values)
═══════════════════════════════════════════════════════════

   string input = "123";
   istringstream iss(input);
   int num;
   iss >> num;          // num is now 123 (as an int!)

That's the EXACT example from the review handout.
It safely converts the text "123" into the number 123.

You can also extract MULTIPLE values:
   string line = "John 25 5.9";
   istringstream iss(line);
   string name; int age; double h;
   iss >> name >> age >> h;
   // name="John", age=25, h=5.9

═══════════════════════════════════════════════════════════
PATTERN 2 — ostringstream (values → string)
═══════════════════════════════════════════════════════════

   ostringstream oss;
   oss << "Score: " << 42 << " / " << 100;
   string result = oss.str();   // "Score: 42 / 100"

Use << exactly like with cout. Call .str() to get the final
string. Useful for building log messages, formatted lines
to write to a file, or display strings.

═══════════════════════════════════════════════════════════
WHY THE PDF EMPHASIZES THIS (Lesson 6 review):
═══════════════════════════════════════════════════════════
   ✓ "Prevents crashes from bad input"
   ✓ "Helps validate user input before using it"

If you read user input as a string FIRST, then try to extract
from an istringstream, bad input doesn't crash — it just fails
the extraction, which you can detect.`,

        realWorldAnalogy: `🪣 BUCKETS vs FAUCETS:
   cin/cout       = open faucets (data flows live)
   ostringstream  = a BUCKET you fill yourself
   istringstream  = a bucket you scoop FROM

You can pour data into the bucket (oss << ...), then later
scoop it out as a finished string (oss.str()).
You can also drop a string INTO a bucket (istringstream iss(s))
and ladle out individual values (iss >> num).

Same controls, different container — and the bucket lives
entirely in memory.`,

        commonMistakes: [
          "❌ Forgetting #include <sstream> (the #1 cause of weird compile errors)",
          "❌ Mixing up i and o: istringstream READS, ostringstream WRITES",
          "❌ Forgetting .str() on an ostringstream — it returns the BUILT string",
          "❌ Assuming user input is always valid — that's exactly what string streams help you check",
          "⚠️ Trying to read past end-of-string with istringstream silently fails — check the stream after extraction"
        ],

        memoryAid: `🎯 THE "i / o" RULE:
   i-stringstream  →  INPUT  →  string GOES IN, values come out
   o-stringstream  →  OUTPUT →  values GO IN, string comes out

🎯 THE 4-LINE CHEAT SHEET:

   #include <sstream>                  ← always

   istringstream iss(some_string);     ← parse a string
   iss >> x >> y >> z;                 ← extract typed values

   ostringstream oss;                  ← build a string
   oss << "x=" << x << " y=" << y;
   string result = oss.str();          ← get the final string

🎯 EXAM TELL: if a question shows a string being converted
   to a number safely → istringstream. If it shows pieces
   being assembled into a single string → ostringstream.`,

        exercises: [
          {
            type: "build",
            title: "Both Streams in One Program",
            learningGoal: "Use ostringstream to build a string AND istringstream to parse it",

            description: `One program, both streams. Realistic mini-task.

TASK:
1. Use ostringstream to build the string "Alice 30 5.6"
   from the variables name="Alice", age=30, height=5.6.
2. Print that string.
3. Then use istringstream to PARSE that same string back
   into three new variables, and print them on separate lines.

This is the round-trip pattern: build a string, then later
parse one back. Real programs save oss.str() to a file in
step 1 and read it back as input in step 2.`,

            scaffold: [
              "#include <sstream> for both stream classes",
              "ostringstream oss; oss << name << \" \" << age << \" \" << height;",
              "Get the built string with oss.str()",
              "istringstream iss(thatString); iss >> n2 >> a2 >> h2;"
            ],

            starter: `#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main() {
    string name = "Alice";
    int age = 30;
    double height = 5.6;

    // STEP 1: Build a string with ostringstream → "Alice 30 5.6"


    // STEP 2: Print the built string


    // STEP 3: Use istringstream to parse it back into new variables


    // STEP 4: Print each parsed variable on its own line


    return 0;
}`,

            solution: `#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main() {
    string name = "Alice";
    int age = 30;
    double height = 5.6;

    // STEP 1: build
    ostringstream oss;
    oss << name << " " << age << " " << height;
    string built = oss.str();

    // STEP 2: print built string
    cout << built << endl;

    // STEP 3: parse back
    istringstream iss(built);
    string n2;
    int    a2;
    double h2;
    iss >> n2 >> a2 >> h2;

    // STEP 4: print parsed values
    cout << n2 << endl;
    cout << a2 << endl;
    cout << h2 << endl;

    return 0;
}`,

            selfExplain: [
              "Why doesn't iss >> n2 >> a2 >> h2 crash if the string is malformed? What happens instead?",
              "Could we do step 1 with cout instead? Why use ostringstream?",
              "If we wanted to save 'built' to a file, which Lesson 7 class would we use?"
            ],

            expected: "Alice 30 5.6\nAlice\n30\n5.6\n"
          }
        ]
      },

      {
        id: "sstream-validation",
        name: "Data Validation with String Streams",
        difficulty: "advanced",
        
        concept: `THE BIG IDEA:
Read the WHOLE line as a string first → validate it → then extract.

This avoids cin getting stuck in fail state on bad input.

THE PATTERN:
string line;
getline(cin, line);              // get full line as string
istringstream iss(line);         // wrap in stream

int n;
if (iss >> n) {                  // try to extract
    // Success! n is valid
} else {
    // Bad input — handle it gracefully
}

WHY THIS IS BETTER THAN cin >> n:
• cin can lock up on bad input (need clear() + ignore())
• String streams "fail" cleanly — just check the result
• You can re-parse the same string differently if needed
• Easy to validate format BEFORE using the data

PHONE NUMBER EXAMPLE FROM LESSON:
Format expected: (800) 555-1212

bool isValidPhoneNumber(const string& input) {
    istringstream iss(input);
    char openParen, closeParen, separator;
    int areaCode, firstPart, secondPart;
    
    if (iss >> openParen >> areaCode >> closeParen 
            >> firstPart >> separator >> secondPart) {
        if (openParen == '(' && closeParen == ')' 
            && separator == '-'
            && areaCode >= 100 && firstPart >= 100 
            && secondPart >= 1000) {
            return true;
        }
    }
    return false;
}

The lesson notes that for more complex patterns,
C++11's <regex> is even more powerful (Chapter 24).`,

        realWorldAnalogy: `🛂 AIRPORT SECURITY:
cin >> n directly = letting passengers walk straight to the plane
String stream validation = checking passport at security FIRST

1. Take the whole "passenger" (line)
2. Inspect them (parse with istringstream)
3. ONLY if checks pass, let them board (use the data)
4. If checks fail, send them back politely (no crash)`,

        commonMistakes: [
          "❌ Mixing cin >> and getline — cin leaves a \\n that getline reads as empty!",
          "❌ Not checking the result of iss >> n",
          "❌ Forgetting that >> int won't read '(' — char first, then int",
          "⚠️ Assuming the format — always validate ALL parts (parens, dashes, ranges)"
        ],

        memoryAid: `🎯 VALIDATION RECIPE:
1. getline(cin, line);          ← get full line
2. istringstream iss(line);     ← wrap it
3. if (iss >> value) { ... }    ← try + check
4. Inspect value's range/format ← extra checks

Phone format: (xxx) xxx-xxxx
Extract: char, int, char, int, char, int
                    ↑              ↑       ↑
                    '('   ')' or  ' '    '-'

Always combine extraction success WITH content checks!`,

        exercises: [
          {
            type: "build",
            title: "Validate Integer in Range",
            learningGoal: "Use istringstream for safe input validation",
            
            description: `Read a line from the user. Check if it's a valid
integer between 1 and 100 (inclusive).

Use istringstream — NOT cin >> directly.

Print:
  "Valid: <num>"      if it's an integer in range
  "Out of range"      if it's an integer but outside 1-100
  "Not a number"      if it's not an integer at all`,

            scaffold: [
              "getline(cin, line) to read the whole line",
              "istringstream iss(line) to wrap it",
              "if (iss >> num) — checks if extraction worked",
              "Then check if num is in [1, 100]"
            ],

            starter: `#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main() {
    string line;
    cout << "Enter a number (1-100): ";
    getline(cin, line);
    
    // TODO: Wrap line in istringstream
    
    
    // TODO: Try to extract an int
    // If it works, check the range
    // If not, print "Not a number"
    
    
    
    
    
    return 0;
}`,

            solution: `#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main() {
    string line;
    cout << "Enter a number (1-100): ";
    getline(cin, line);
    
    istringstream iss(line);
    int num;
    
    if (iss >> num) {
        if (num >= 1 && num <= 100) {
            cout << "Valid: " << num << endl;
        } else {
            cout << "Out of range" << endl;
        }
    } else {
        cout << "Not a number" << endl;
    }
    
    return 0;
}`,

            selfExplain: [
              "Why is this safer than cin >> num directly?",
              "What happens if user types '42abc'? Does iss >> num succeed?",
              "Why do we need BOTH the extraction check AND the range check?"
            ]
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  📁 SECTION 2 — FILE HANDLING  (Lesson 7, PDF §2)
  //
  //  Key Concepts:
  //    • ofstream  → write to a file        (Header: <fstream>)
  //    • ifstream  → read from a file
  //    • ios::out / ios::in / ios::app → how the file is opened
  //
  //  Key Pattern:
  //      while (file >> data)   // read until file ends
  //
  //  Common Mistakes:
  //    ⚠️ Using eof() incorrectly
  //    ⚠️ Not checking if (!file)
  //    ⚠️ Forgetting to close file
  // ═══════════════════════════════════════════════════════════════════
  files: {
    id: "files",
    name: "File I/O",
    icon: "📁",
    color: "#0ea5e9",
    subtitle: "Persistent storage - Lesson 7",
    concepts: [
      {
        id: "file-basics",
        name: "File I/O: ofstream + ifstream Together",
        difficulty: "beginner",

        concept: `Files = PERMANENT storage. Memory (RAM) is wiped when
your program ends. Files survive on disk for next time.

Header you MUST include: #include <fstream>

═══════════════════════════════════════════════════════════
TWO CLASSES — one for writing, one for reading
═══════════════════════════════════════════════════════════

   ofstream  →  OUTPUT to file (write)   — like cout
   ifstream  →  INPUT  from file (read)  — like cin

Memory hook: same "i / o" rule as last lesson.
   "i" = input  = read FROM the file
   "o" = output = write INTO a file

If you can use cin and cout, you can use ifstream/ofstream.
The syntax is IDENTICAL — only the name changes.

═══════════════════════════════════════════════════════════
PATTERN 1 — ofstream (write to a file)
═══════════════════════════════════════════════════════════

   #include <fstream>
   using namespace std;

   ofstream file("data.txt");   // opens (creates) data.txt
   file << "Hello, world";      // write — same syntax as cout!
   file.close();                // close when done

That's the EXACT example from the review handout.

═══════════════════════════════════════════════════════════
PATTERN 2 — ifstream (read from a file)
═══════════════════════════════════════════════════════════

   ifstream file("data.txt");   // opens data.txt for reading
   string text;
   file >> text;                // read ONE word
   file.close();

═══════════════════════════════════════════════════════════
THE FILE-READING IDIOM (THE PDF CALLS THIS OUT!)
═══════════════════════════════════════════════════════════

To read EVERY value until end-of-file:

   while (file >> data) {
       // do something with data
   }

   👉 The loop reads until the stream "fails" (no more data).
      This is the SAFE, IDIOMATIC way to read a file.
      The professor literally wrote this on the review:
      "while (file >> data)  → Reads until file ends"

═══════════════════════════════════════════════════════════
THREE THINGS THE PDF SAYS YOU MUST DO
═══════════════════════════════════════════════════════════

1️⃣  Always check if file opened successfully:
       if (!file) {
           cout << "Error: file did not open";
           return 1;
       }

2️⃣  Use while (file >> data) to read until end (NOT eof()).

3️⃣  Don't forget to close the file: file.close();
       (technically auto-closed on destruction, but explicit
        close is the habit the exam expects)

═══════════════════════════════════════════════════════════
PUTTING IT ALL TOGETHER
═══════════════════════════════════════════════════════════

   // WRITE three numbers
   ofstream out("nums.txt");
   if (!out) { cout << "open failed"; return 1; }
   out << 10 << " " << 20 << " " << 30;
   out.close();

   // READ them back
   ifstream in("nums.txt");
   if (!in)  { cout << "open failed"; return 1; }
   int n;
   while (in >> n) cout << n << endl;
   in.close();`,

        realWorldAnalogy: `📄 NOTEBOOK ANALOGY:
   ofstream = a pen, writing into a notebook on your desk
   ifstream = your eyes, reading lines out of the notebook

When you stop writing, you close the notebook (file.close()).
The next day (= next run of the program) the words are still
there — that's persistence.

If the notebook is missing or locked, you check before writing:
   if (!file) → "I couldn't open the notebook!"`,

        commonMistakes: [
          "❌ Forgetting #include <fstream>",
          "❌ Using eof() incorrectly — prefer  while (file >> data)",
          "❌ Not checking if (!file) before reading/writing",
          "❌ Forgetting file.close()",
          "❌ Mixing up i and o: ifstream READS, ofstream WRITES",
          "⚠️ Opening a file with ofstream WIPES the existing contents (use ios::app to append — see next concept)"
        ],

        memoryAid: `🎯 THE 5-STEP FILE PROGRAM:
   1. #include <fstream>
   2. open:    ofstream out("file.txt");   /  ifstream in("file.txt");
   3. check:   if (!out) { error; return 1; }
   4. use:     out << data;                 /  while (in >> x) ...
   5. close:   out.close();                  /  in.close();

🎯 SAME SYNTAX AS CONSOLE I/O:
   cout    << x;     →  out << x;
   cin     >> x;     →  in  >> x;
   while (cin >> x)  →  while (in >> x)

🎯 THE EXAM LINE TO REMEMBER:
       while (file >> data)
   This is the IDIOMATIC read-until-end loop. Use it instead
   of any eof() trickery — eof() has off-by-one traps.`,

        exercises: [
          {
            type: "build",
            title: "Write Then Read (The PDF's Coding Practice #5)",
            learningGoal: "Use ofstream and ifstream in one program",

            description: `The review handout's Practice Problem #5 says:
   "Read from file and display data"

This exercise does both halves: write some numbers to a file,
then read them back and print them. Master this pattern and
you've got 80% of Lesson 7 mastered.

TASK:
1. Open scores.txt for WRITING. Check it opened.
2. Write the numbers 85, 92, 77, 64, 100 to it (separated by spaces).
3. Close it.
4. Open scores.txt for READING. Check it opened.
5. Use while (file >> n) to read each number and print it on its
   own line.
6. Close it.`,

            scaffold: [
              "Two files needed: <iostream> and <fstream>",
              "ofstream out(\"scores.txt\");  →  if (!out) { return 1; }",
              "out << 85 << \" \" << 92 << \" \" << 77 << \" \" << 64 << \" \" << 100;",
              "ifstream in(\"scores.txt\");   →  if (!in)  { return 1; }",
              "int n;  while (in >> n) cout << n << endl;"
            ],

            starter: `#include <iostream>
#include <fstream>
using namespace std;

int main() {
    // STEP 1-3: WRITE to scores.txt



    // STEP 4-6: READ from scores.txt and print each number



    return 0;
}`,

            solution: `#include <iostream>
#include <fstream>
using namespace std;

int main() {
    // WRITE
    ofstream out("scores.txt");
    if (!out) {
        cout << "Could not open for writing";
        return 1;
    }
    out << 85 << " " << 92 << " " << 77 << " " << 64 << " " << 100;
    out.close();

    // READ
    ifstream in("scores.txt");
    if (!in) {
        cout << "Could not open for reading";
        return 1;
    }
    int n;
    while (in >> n) {
        cout << n << endl;
    }
    in.close();

    return 0;
}`,

            selfExplain: [
              "Why do we need TWO if (!file) checks — one for write, one for read?",
              "What does while (in >> n) actually return when the file ends?",
              "If we ran this program TWICE, would it write 10 numbers? (Hint: ofstream wipes by default!)",
              "What header do we need for ofstream/ifstream?"
            ],

            expected: "85\n92\n77\n64\n100\n"
          }
        ]
      },


      {
        id: "file-open-modes",
        name: "File-Open Modes",
        difficulty: "intermediate",
        
        concept: `THE MODES (Fig. 14.3 from Deitel):

ios::out     Open for OUTPUT.
             ⚠️ Truncates existing file by default!

ios::in      Open for INPUT.
             Default mode for ifstream.

ios::app     APPEND all output to end of file.
             Existing data is preserved.

ios::ate     Open for output, jump to END of file,
             but allow writing ANYWHERE in the file.
             (Different from app — app forces all
             writes to the end.)

ios::trunc   Discard the file's contents.
             This is the default action when ios::out
             is used.

ios::binary  Open for binary (non-text) I/O.

COMBINING MODES with bitwise OR ( | ):
ofstream f("data.txt", ios::out | ios::app);
fstream  f("log.bin", ios::in | ios::out | ios::binary);

QUICK PICKING GUIDE:
• Want to write fresh, wipe old data?  → ios::out
• Want to add to the end, keep old data? → ios::app
• Want to read and never modify?         → ios::in
• Need raw bytes (images, structs)?      → ios::binary

DEFAULTS:
ofstream → ios::out (truncates!)
ifstream → ios::in
fstream  → no default — you MUST specify!`,

        realWorldAnalogy: `📓 NOTEBOOK MODES:
ios::out   = NEW notebook (rip out all old pages first!)
ios::app   = SAME notebook, only write on the LAST page
ios::ate   = SAME notebook, flip to last page, but you
             can rip out and rewrite ANY page after that
ios::in    = read-only (library card — no writing!)
ios::trunc = "make this notebook blank" (built into ios::out)
ios::binary = writing in code, not English (raw bytes)`,

        commonMistakes: [
          "❌ Using ios::out on a file you wanted to keep — bye-bye data",
          "❌ Forgetting | (bitwise OR) when combining: ios::out, ios::app is WRONG syntax",
          "❌ Confusing ios::app and ios::ate (they're different!)",
          "❌ Forgetting ios::binary for non-text files (corrupts data on Windows!)",
          "⚠️ fstream with no mode → undefined behavior; always specify"
        ],

        memoryAid: `🎯 MODE MNEMONICS:
out   = OUTput  (and TRUNCATES — be careful!)
in    = INput   (read only)
app   = APPend  (only at the end)
ate   = AT End  (start at end, but write anywhere)
trunc = TRUNCate (wipe it)
binary = BINARY (no text translation)

⚠️ ios::out vs ios::app — the EXAM TRAP:
  ios::out  → wipes the file
  ios::app  → keeps existing data, adds to end

Combine with | :
  ios::in | ios::out  ← read AND write same stream`,

        exercises: [
          {
            type: "build",
            title: "Append, Don't Overwrite",
            learningGoal: "Pick the correct file-open mode",
            
            description: `A logger should ADD a new log line every time the
program runs, WITHOUT erasing previous logs.

Currently the program uses ios::out and the log
keeps getting wiped. Fix the mode so old entries
are preserved.`,

            starter: `#include <iostream>
#include <fstream>
using namespace std;

int main() {
    // BUG: this wipes the log every time the program runs
    ofstream log("server.log", ios::out);
    
    if (!log) {
        cerr << "Log file could not be opened" << endl;
        return 1;
    }
    
    log << "Server started at 12:00" << endl;
    log.close();
    
    cout << "Logged!" << endl;
    return 0;
}`,

            solution: `#include <iostream>
#include <fstream>
using namespace std;

int main() {
    // FIXED: ios::app keeps old data and writes to end
    ofstream log("server.log", ios::app);
    
    if (!log) {
        cerr << "Log file could not be opened" << endl;
        return 1;
    }
    
    log << "Server started at 12:00" << endl;
    log.close();
    
    cout << "Logged!" << endl;
    return 0;
}`,

            selfExplain: [
              "Why did ios::out wipe the file each time?",
              "What's the difference between ios::app and ios::ate here?",
              "If we wanted to read AND append, what mode combo would we use?"
            ],

            expected: "Logged!\n"
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  🧬 SECTION 3 — CLASSES (ADVANCED)  (Lesson 8, PDF §3)
  //
  //  Key Concepts:
  //    • Constructor → runs at object creation (initialize values)
  //    • Destructor  → runs at object destruction (free memory)
  //    • this        → pointer to current object
  //    • Dot vs Arrow:   obj.method()  vs  ptr->method()
  //    • Static members → one copy shared across all objects
  //
  //  Rule of Three (IMPORTANT):
  //    If your class uses dynamic memory, you MUST define:
  //      1. Destructor
  //      2. Copy constructor
  //      3. Copy assignment operator
  //    → Prevents memory leaks and crashes.
  // ═══════════════════════════════════════════════════════════════════
  advancedClasses: {
    id: "advancedClasses",
    name: "Advanced Classes",
    icon: "🧬",
    color: "#14b8a6",
    subtitle: "Resource management & OOP deep-dive - Lesson 8",
    concepts: [
      {
        id: "dot-arrow-this",
        name: "Dot, Arrow, and the 'this' Pointer",
        difficulty: "intermediate",

        concept: `THREE WAYS TO REACH AN OBJECT'S MEMBERS:

1️⃣  DOT (.) — when you have an OBJECT
    Dog d;
    d.bark();
    d.name = "Rex";

2️⃣  ARROW (->) — when you have a POINTER to an object
    Dog* p = new Dog();
    p->bark();          // shorthand for (*p).bark()
    p->name = "Rex";    // shorthand for (*p).name

3️⃣  THE 'this' POINTER — inside a member function
    'this' is an implicit pointer to the object that
    the method was called on.

WHEN DO YOU NEED 'this'?
• To resolve name conflicts (param vs member):
  void setName(string name) { this->name = name; }

• To return the current object (chaining, copy assignment):
  return *this;

• To pass the object to another function:
  someFunc(this);

KEY INSIGHT
Inside a method, plain "x" already refers to the member x —
'this->x' is only NEEDED when there's a naming collision.
But it's never WRONG to use this->.`,

        realWorldAnalogy: `📞 PHONE CALLS:
Object access  = Calling someone in the same room (just talk: dot)
Pointer access = Calling them on the phone — you only have
                  their number, not them — so you "dial through"
                  with arrow ->
'this'         = "I'm the one being asked." When someone calls
                  YOU, your brain knows YOU are the subject.
                  Inside a method, the object knows it is "this."`,

        commonMistakes: [
          "❌ Using . on a pointer:  ptr.method()   ← compile error",
          "❌ Using -> on an object:  obj->method()   ← compile error",
          "❌ Forgetting this-> when parameter shadows a member (silently does nothing)",
          "❌ Returning `this` instead of `*this` for chaining (returns a pointer, not the object)",
          "⚠️ Calling delete this; from inside a method (legal but VERY dangerous — leaves dangling references)"
        ],

        memoryAid: `🎯 . vs -> :
"Object dot, pointer arrow."
   obj.x     ↔ ptr->x
   obj.f()   ↔ ptr->f()

🎯 The arrow IS just shorthand:
   ptr->x   ≡   (*ptr).x

🎯 'this' is always a POINTER, so use ->:
   this->name   ✓
   this.name    ✗`,

        exercises: [
          {
            type: "build",
            title: "Shadowed Parameter — Use 'this'",
            learningGoal: "Use this-> to disambiguate parameter from member",

            description: `The constructor parameter has the same name as the data
member ("value"). Use the 'this' pointer to assign the
parameter to the member. Then in main(), create a Box on
the heap and use the arrow operator to call show().`,

            scaffold: [
              "Inside Box(int value), write this->value = value;",
              "In main, write Box* b = new Box(42);",
              "Use b->show() to print",
              "Don't forget delete b;"
            ],

            starter: `#include <iostream>
using namespace std;

class Box {
private:
    int value;
public:
    Box(int value) {
        // TODO: assign parameter to member using 'this'
    }
    void show() {
        cout << "Box holds " << value << endl;
    }
};

int main() {
    // TODO: create Box on the heap with value 42
    // TODO: call show() through the pointer
    // TODO: delete the box
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Box {
private:
    int value;
public:
    Box(int value) {
        this->value = value;   // member ← parameter
    }
    void show() {
        cout << "Box holds " << value << endl;
    }
};

int main() {
    Box* b = new Box(42);
    b->show();
    delete b;
    return 0;
}`,

            selfExplain: [
              "What would happen if you wrote `value = value;` without `this->`?",
              "Why do we use -> instead of . on `b`?",
              "Could you have written (*b).show() instead? Would it do the same thing?"
            ],

            expected: "Box holds 42\n"
          }
        ]
      },

      {
        id: "rule-of-three",
        name: "Rule of Three (Deep Copy)",
        difficulty: "advanced",

        concept: `If a class manages a RAW RESOURCE (like memory from new),
the COMPILER-GENERATED copy is dangerous — it copies only
the POINTER, not what it points to. Two objects end up
sharing the same array, then BOTH try to delete it.

THE RULE OF THREE (C++03)
If you need ONE of these, you almost certainly need ALL THREE:

1. DESTRUCTOR
     ~ClassName() { delete[] data; }

2. COPY CONSTRUCTOR (creates a new object from another)
     ClassName(const ClassName& other);

3. COPY ASSIGNMENT OPERATOR (replaces an existing object's contents)
     ClassName& operator=(const ClassName& other);

THE PROBLEM SHALLOW COPY CAUSES
   DynamicArray a(5);
   DynamicArray b = a;   // shallow copy: b.arr == a.arr
   // ...
   // ~a runs: delete[] arr;
   // ~b runs: delete[] SAME arr; ← double free, CRASH

DEEP COPY = make a new buffer and copy the contents.

COPY ASSIGNMENT GOTCHAS
1. Self-assignment guard:    if (this != &other) { ... }
2. Free OLD memory before allocating new
3. Return *this for chaining (a = b = c;)`,

        realWorldAnalogy: `📦 SHARED vs OWN COPY:
Shallow copy = Two friends share ONE Netflix password.
   When one cancels the account, the other is locked out
   (or worse, both try to cancel and chaos ensues).

Deep copy = Each friend opens their OWN account.
   They have independent copies of everything; one
   canceling doesn't affect the other.

The Rule of Three says: if your class owns something,
make sure each copy owns its OWN something.`,

        commonMistakes: [
          "❌ Defining only the destructor — copies still do shallow copy and crash",
          "❌ Forgetting the self-assignment check (a = a; deletes your own data)",
          "❌ Not deleting old memory in operator= before allocating new (memory leak)",
          "❌ Returning the wrong type from operator= (must be ClassName&, not void)",
          "❌ Forgetting `const` on the parameter (const ClassName& other)",
          "⚠️ Using = in member initializer in copy ctor when you should be allocating fresh memory"
        ],

        memoryAid: `🎯 RULE OF THREE TRIO:
   ~Class()                 ← clean up
   Class(const Class& o)    ← build from another
   Class& operator=(const Class& o)  ← overwrite from another

🎯 COPY ASSIGNMENT 4-STEP:
   1. if (this != &other) return *this;   ← self-check
   2. delete[] old;                       ← free old
   3. allocate + copy from other          ← deep copy
   4. return *this;                       ← chaining`,

        exercises: [
          {
            type: "build",
            title: "Add Deep Copy to a Dynamic Array",
            learningGoal: "Implement copy constructor and copy assignment",

            description: `IntArray owns a dynamic int array. Right now it has only
a destructor, which means copying causes a double-free crash.
Add the copy constructor and copy assignment operator so each
copy owns its own buffer.`,

            scaffold: [
              "Copy constructor: allocate new arr of other.size, copy all elements",
              "operator= : self-check, delete[] old arr, allocate new, copy, return *this",
              "Both should make IntArray independent of the source"
            ],

            starter: `#include <iostream>
using namespace std;

class IntArray {
private:
    int* arr;
    int size;
public:
    IntArray(int n) {
        size = n;
        arr = new int[size];
        for (int i = 0; i < size; i++) arr[i] = i;
    }

    ~IntArray() { delete[] arr; }

    // TODO: copy constructor
    // IntArray(const IntArray& other) { ... }

    // TODO: copy assignment operator
    // IntArray& operator=(const IntArray& other) { ... }

    void set(int i, int v) { arr[i] = v; }
    void print() {
        for (int i = 0; i < size; i++) cout << arr[i] << " ";
        cout << endl;
    }
};

int main() {
    IntArray a(3);
    IntArray b = a;        // copy constructor
    b.set(0, 99);
    a.print();             // 0 1 2  (not affected!)
    b.print();             // 99 1 2

    IntArray c(5);
    c = a;                 // copy assignment
    c.print();             // 0 1 2

    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class IntArray {
private:
    int* arr;
    int size;
public:
    IntArray(int n) {
        size = n;
        arr = new int[size];
        for (int i = 0; i < size; i++) arr[i] = i;
    }

    ~IntArray() { delete[] arr; }

    IntArray(const IntArray& other) {
        size = other.size;
        arr = new int[size];
        for (int i = 0; i < size; i++)
            arr[i] = other.arr[i];
    }

    IntArray& operator=(const IntArray& other) {
        if (this != &other) {
            delete[] arr;
            size = other.size;
            arr = new int[size];
            for (int i = 0; i < size; i++)
                arr[i] = other.arr[i];
        }
        return *this;
    }

    void set(int i, int v) { arr[i] = v; }
    void print() {
        for (int i = 0; i < size; i++) cout << arr[i] << " ";
        cout << endl;
    }
};

int main() {
    IntArray a(3);
    IntArray b = a;
    b.set(0, 99);
    a.print();
    b.print();

    IntArray c(5);
    c = a;
    c.print();

    return 0;
}`,

            selfExplain: [
              "Why does removing the copy constructor cause a crash, even though we only have a destructor?",
              "What goes wrong if you skip `if (this != &other)`?",
              "Why must operator= return ClassName& (a reference) and not void?",
              "Why do we delete[] the old array BEFORE allocating the new one?"
            ],

            expected: "0 1 2 \n99 1 2 \n0 1 2 \n"
          }
        ]
      },
      {
        id: "static-members",
        name: "Static Members & Singleton",
        difficulty: "intermediate",

        concept: `STATIC members belong to the CLASS itself, not to any
particular object. There is exactly ONE copy, shared by all
instances.

STATIC DATA MEMBER
   class Widget {
       static int count;     // declaration (inside class)
   };
   int Widget::count = 0;    // definition (outside class, REQUIRED)

   • Shared across all Widget objects
   • Access via Widget::count or  obj.count

STATIC MEMBER FUNCTION
   class Widget {
   public:
       static int getCount() { return count; }
   };

   • Called without an object: Widget::getCount()
   • Has NO 'this' pointer
   • Can ONLY access static members (no per-object data!)

CLASSIC USES
1. Object counters (count instances created)
2. Shared configuration / cached resources
3. The SINGLETON pattern (exactly one instance, ever)

SINGLETON SKETCH
   class Singleton {
   public:
       static Singleton& getInstance() {
           static Singleton instance;   // created once, ever
           return instance;
       }
       Singleton(const Singleton&) = delete;
       void operator=(const Singleton&) = delete;
   private:
       Singleton() { }                  // private constructor
   };

   • Constructor private → no outsider can build one
   • Copy / assignment deleted → no duplicates
   • One static local instance → first call creates, later calls reuse`,

        realWorldAnalogy: `🏛️ THE CLASS BULLETIN BOARD:
Regular members = Each student's personal notebook
Static members  = The classroom's single bulletin board

Everyone shares the bulletin board. Anyone can read it,
the right people can update it, but it's not "owned" by
any one student. When a new student arrives, the bulletin
board is already there.

Singleton = "There is exactly one cafeteria in this building."
You can't build a second one. Everyone uses the same one.`,

        commonMistakes: [
          "❌ Forgetting to DEFINE the static data member outside the class (linker error: undefined reference)",
          "❌ Calling a non-static method from a static method (no 'this' to use!)",
          "❌ Using 'this' inside a static method",
          "❌ Re-initializing the static data member every time the constructor runs",
          "❌ Making everything static and ending up with a glorified namespace",
          "⚠️ Singleton overuse — singletons are global state in disguise; hard to test"
        ],

        memoryAid: `🎯 STATIC DATA — TWO STEPS:
   1. DECLARE inside class:   static int count;
   2. DEFINE outside class:   int ClassName::count = 0;

🎯 STATIC METHOD — NO 'this':
   class C { static void f(); };
   C::f();        ← call without an object
   Inside f(): can ONLY touch static stuff

🎯 SINGLETON CHECKLIST:
   ✓ private constructor
   ✓ static getInstance() returning a reference
   ✓ static local instance inside getInstance()
   ✓ deleted copy ctor and copy assignment`,

        exercises: [
          {
            type: "build",
            title: "Count Your Instances",
            learningGoal: "Use a static data member and static function",

            description: `Add a static counter to the Widget class that tracks how
many Widget objects currently exist. Increment in the
constructor, decrement in the destructor. Provide a static
member function getCount() that returns the current count
without needing a Widget object.`,

            scaffold: [
              "Declare: static int count; inside the class (private)",
              "Define: int Widget::count = 0; outside the class",
              "Constructor: count++;",
              "Destructor: count--;",
              "Static function: static int getCount() { return count; }"
            ],

            starter: `#include <iostream>
using namespace std;

class Widget {
private:
    // TODO: static int count;
public:
    Widget() {
        // TODO: increment count
    }
    ~Widget() {
        // TODO: decrement count
    }
    // TODO: static int getCount()
};

// TODO: define Widget::count = 0;

int main() {
    cout << "Start: " << Widget::getCount() << endl;
    Widget a;
    Widget b;
    cout << "After 2: " << Widget::getCount() << endl;
    {
        Widget c;
        cout << "After 3: " << Widget::getCount() << endl;
    } // c destroyed here
    cout << "End: " << Widget::getCount() << endl;
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Widget {
private:
    static int count;
public:
    Widget()  { count++; }
    ~Widget() { count--; }

    static int getCount() { return count; }
};

int Widget::count = 0;   // REQUIRED definition

int main() {
    cout << "Start: " << Widget::getCount() << endl;
    Widget a;
    Widget b;
    cout << "After 2: " << Widget::getCount() << endl;
    {
        Widget c;
        cout << "After 3: " << Widget::getCount() << endl;
    } // c destroyed here
    cout << "End: " << Widget::getCount() << endl;
    return 0;
}`,

            selfExplain: [
              "Why do we need `int Widget::count = 0;` outside the class?",
              "Why can getCount() be marked static — what does that buy us?",
              "What error would you get if getCount() tried to read a non-static member?",
              "Why does count drop back to 2 when c goes out of scope?"
            ],

            expected: "Start: 0\nAfter 2: 2\nAfter 3: 3\nEnd: 2\n"
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  🎭 SECTION 4 — OPERATOR OVERLOADING  (Lesson 9, PDF §4)
  //
  //  Key Concept:
  //    Define how operators (+, -, <<, >>, ==, ...) work for YOUR objects.
  //    Makes objects behave like built-in types.
  //
  //  Forms covered:
  //    • Binary operator   →  Integer operator+(const Integer& other)
  //    • Unary operator    →  MyNumber operator-()
  //    • Stream operators  →  cout << obj;   cin >> obj;
  //
  //  Common Mistakes:
  //    ⚠️ Returning the wrong type
  //    ⚠️ Modifying instead of returning a new object
  //    ⚠️ Forgetting const
  // ═══════════════════════════════════════════════════════════════════
  operatorOverloading: {
    id: "operatorOverloading",
    name: "Operator Overloading",
    icon: "🎭",
    color: "#f97316",
    subtitle: "Custom behavior for +, -, <<, == ... - Lesson 9",
    concepts: [
      {
        id: "overload-basics",
        name: "Operator Overloading Basics",
        difficulty: "intermediate",

        concept: `OPERATOR OVERLOADING = teaching C++ operators
(+, -, *, ==, <<, etc.) how to work with YOUR classes.

Without overloading:
   Complex a(1, 2), b(3, 4);
   Complex c = a.add(b);          // works but ugly

With overloading:
   Complex c = a + b;             // reads naturally

THE GENERAL SYNTAX
Define a function whose name is the keyword 'operator'
followed by the symbol:

   returnType operator@(parameters);

The @ stands for the operator: +, -, ==, [], <<, …

TWO WAYS TO IMPLEMENT
1. MEMBER function
   • Left operand IS your class (it's 'this')
   • Takes one fewer parameter than the operator's arity
   • Has access to private members directly

2. NON-MEMBER function (often friend)
   • Both operands are explicit parameters
   • REQUIRED when left operand isn't your class
     (e.g., cout << obj, 10 + obj)

WHAT YOU CAN'T OVERLOAD
   ::    .    .*    ?:    sizeof    typeid
You also CAN'T:
• Invent new operators (no operator@@)
• Change precedence or associativity
• Change the number of operands an operator takes

GUIDING PRINCIPLE
"Do as the ints do." If + on your class doesn't behave
roughly like addition, you've made code that lies.`,

        realWorldAnalogy: `🎭 ACTORS WEARING DIFFERENT MASKS:
The + operator is one actor. With ints, it adds numbers.
With strings, it concatenates. With your Complex class,
it adds complex numbers — same actor, different mask.

Operator overloading is just casting that actor for a
new role with your class. The audience (other programmers)
still recognizes the actor — DON'T put a + sign on something
that subtracts. That's bad casting.`,

        commonMistakes: [
          "❌ Overloading + to do something that isn't addition-like (confusing!)",
          "❌ Trying to overload :: or .  — not allowed",
          "❌ Trying to invent operator** — can't create new operators",
          "❌ Forgetting `operator` keyword: writing `Complex +(...)` instead of `Complex operator+(...)`",
          "❌ Returning a reference to a local — dangling reference disaster",
          "⚠️ Overloading just because you can — sometimes a named method is clearer"
        ],

        memoryAid: `🎯 THE OVERLOAD RECIPE:
   returnType operator@(params)

🎯 PICK MEMBER vs NON-MEMBER:
   Left operand is YOUR class?      → member is fine
   Left operand is built-in/stream? → MUST be non-member
   Need symmetry (10 + obj works)?  → non-member

🎯 FORBIDDEN OPERATORS (memorize):
   ::  .  .*  ?:  sizeof  typeid
   "Scope, dot, dot-star, ternary, sizeof, typeid"`,

        exercises: [
          {
            type: "build",
            title: "Spot the Overload Errors",
            learningGoal: "Identify legal vs illegal operator overloads",

            description: `Look at the four declarations below. ONLY ONE is a legal
operator overload. Rewrite the file so that just the legal
one remains, and main() compiles and prints "Wrap value: 7".`,

            scaffold: [
              "Eliminate any that overload :: . ?: or invent new symbols",
              "Make sure the legal one uses the keyword 'operator'",
              "The keeper should be operator+ on the Wrap class"
            ],

            starter: `#include <iostream>
using namespace std;

class Wrap {
public:
    int v;
    Wrap(int x) : v(x) {}

    // (A) Wrap operator::(const Wrap& o) { return Wrap(v + o.v); }
    // (B) Wrap operator+(const Wrap& o)  { return Wrap(v + o.v); }
    // (C) Wrap operator?:(const Wrap& o) { return Wrap(v + o.v); }
    // (D) Wrap operator@(const Wrap& o)  { return Wrap(v + o.v); }
};

int main() {
    Wrap a(3), b(4);
    Wrap c = a + b;
    cout << "Wrap value: " << c.v << endl;
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Wrap {
public:
    int v;
    Wrap(int x) : v(x) {}

    // (B) is the only legal one — + can be overloaded.
    // (A) :: cannot be overloaded.
    // (C) ?: cannot be overloaded.
    // (D) @ doesn't exist in C++ — can't invent operators.
    Wrap operator+(const Wrap& o) { return Wrap(v + o.v); }
};

int main() {
    Wrap a(3), b(4);
    Wrap c = a + b;
    cout << "Wrap value: " << c.v << endl;
    return 0;
}`,

            selfExplain: [
              "Why is overloading :: forbidden?",
              "Why can't you create operator@?",
              "What does the keyword `operator` do exactly?"
            ],

            expected: "Wrap value: 7\n"
          }
        ]
      },

      {
        id: "unary-operators",
        name: "Unary Operator Overloading",
        difficulty: "intermediate",

        concept: `UNARY operators take ONE operand. Examples:
   -x     !x     ++x     --x     *p     &x

AS A MEMBER FUNCTION (no parameters — 'this' IS the operand):
   class MyNum {
       int value;
   public:
       MyNum operator-() const {
           return MyNum(-value);
       }
   };

   MyNum a(7);
   MyNum b = -a;        // calls a.operator-()

PRE-INCREMENT vs POST-INCREMENT
Both look like operator++ but C++ uses a TRICK to tell
them apart — the postfix version takes a dummy int:

   MyNum& operator++();          // PRE:  ++a
   MyNum  operator++(int);       // POST: a++   ← dummy int

The 'int' parameter has no value — it's just a marker
the compiler uses to pick the right overload.

KEY DIFFERENCES:
   Pre-increment :  modify, return reference to *this
   Post-increment:  save old value, modify, return OLD by value

   MyNum& operator++() {           // pre
       ++value;
       return *this;
   }
   MyNum operator++(int) {         // post
       MyNum old = *this;
       ++value;
       return old;
   }

WHY THE DIFFERENCE?
Because that's what built-in ints do! a++ gives you the
PREVIOUS value as part of an expression; ++a gives the new one.`,

        realWorldAnalogy: `📷 PRE vs POST INCREMENT — TAKING A PHOTO:
++a = "Update first, then show me." (current you, after change)
a++ = "Show me first, then update." (a snapshot of the OLD you)

The post-increment must save a copy BEFORE changing, which
is why it returns by value (the old snapshot). Pre can just
return itself by reference — no snapshot needed.

That's also why post is slower for big objects — it copies!`,

        commonMistakes: [
          "❌ Forgetting the dummy `int` parameter on postfix ++",
          "❌ Returning the new value from postfix ++ (should return OLD value)",
          "❌ Returning by reference from postfix ++ (the old snapshot is local — dangling ref!)",
          "❌ Marking pre-increment const (it modifies the object)",
          "❌ Confusing operator-() (negation, unary) with operator-(other) (subtraction, binary)",
          "⚠️ Using a++ in a hot loop on a big object — prefer ++a (no copy)"
        ],

        memoryAid: `🎯 UNARY MEMBER SIGNATURES:
   T  operator-() const;        ← negation
   T& operator++();              ← pre-increment
   T  operator++(int);           ← post-increment (dummy int!)
   bool operator!() const;       ← logical not

🎯 PRE vs POST RULE OF THUMB:
   PRE  → return *this  (by reference)
   POST → save old, ++this, return old (by value)

🎯 "Use ++a unless you actually NEED the old value."`,

        exercises: [
          {
            type: "build",
            title: "Negate and Increment a Counter",
            learningGoal: "Implement unary operator- and pre/post operator++",

            description: `Add three unary operator overloads to Counter:
1. operator-()      → returns a Counter with the negated value
2. operator++()     → pre-increment: bump value, return *this
3. operator++(int)  → post-increment: return OLD, then bump

Verify the output exactly matches the expected output.`,

            scaffold: [
              "Negation: return Counter(-value);",
              "Pre-inc: ++value; return *this;",
              "Post-inc: Counter old = *this; ++value; return old;",
              "Pre returns by reference (T&), post returns by value (T)"
            ],

            starter: `#include <iostream>
using namespace std;

class Counter {
private:
    int value;
public:
    Counter(int v = 0) : value(v) {}

    // TODO: Counter operator-() const
    // TODO: Counter& operator++()      (pre)
    // TODO: Counter  operator++(int)   (post)

    int get() const { return value; }
};

int main() {
    Counter c(5);

    Counter neg = -c;
    cout << "neg=" << neg.get() << endl;          // -5

    Counter pre = ++c;
    cout << "pre=" << pre.get() << " c=" << c.get() << endl;  // 6 6

    Counter post = c++;
    cout << "post=" << post.get() << " c=" << c.get() << endl; // 6 7
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Counter {
private:
    int value;
public:
    Counter(int v = 0) : value(v) {}

    Counter operator-() const {
        return Counter(-value);
    }

    Counter& operator++() {       // pre
        ++value;
        return *this;
    }

    Counter operator++(int) {     // post (dummy int)
        Counter old = *this;
        ++value;
        return old;
    }

    int get() const { return value; }
};

int main() {
    Counter c(5);

    Counter neg = -c;
    cout << "neg=" << neg.get() << endl;

    Counter pre = ++c;
    cout << "pre=" << pre.get() << " c=" << c.get() << endl;

    Counter post = c++;
    cout << "post=" << post.get() << " c=" << c.get() << endl;
    return 0;
}`,

            selfExplain: [
              "Why does the post-increment overload have an `int` parameter that's never used?",
              "Why does pre-increment return Counter& (reference) but post-increment returns Counter (value)?",
              "Why is operator-() const but operator++() is not?",
              "After `Counter post = c++;` what are the values of post and c, and why?"
            ],

            expected: "neg=-5\npre=6 c=6\npost=6 c=7\n"
          }
        ]
      },

      {
        id: "binary-operators",
        name: "Binary Operator Overloading",
        difficulty: "intermediate",

        concept: `BINARY operators take TWO operands. Examples:
   a + b     a - b     a * b     a == b     a < b

AS A MEMBER FUNCTION (one parameter — 'this' is the LEFT operand):

   class Complex {
       double real, imag;
   public:
       Complex operator+(const Complex& other) const {
           return Complex(real + other.real, imag + other.imag);
       }
       bool operator==(const Complex& other) const {
           return real == other.real && imag == other.imag;
       }
   };

   Complex a, b;
   Complex c = a + b;     // means a.operator+(b)

DESIGN CHOICES — WHY THESE THREE THINGS?

1. Parameter is 'const T&' (const reference)
   • const → "I won't modify the right operand"
   • &     → "Don't make a copy — could be expensive"

2. Function is marked 'const'
   • "I won't modify the left operand (this) either"
   • a + b shouldn't change a or b

3. Returns a NEW T by VALUE (not by reference!)
   • The result is a NEW object, not one of the operands
   • Returning a reference to a local = dangling reference

WHEN TO USE BY-REFERENCE RETURN
For operators that DO modify and want to chain:
   T& operator+=(const T& o) {
       /* update *this */
       return *this;            // chain: a += b += c;
   }

COMPARISON OPERATORS
Return bool, mark const, take const T&:
   bool operator==(const T& o) const;
   bool operator<(const T& o) const;

If you define ==, also define != (consistency).
If you define <, also define >, <=, >=.`,

        realWorldAnalogy: `🧮 ARITHMETIC vs ASSIGNMENT:
Arithmetic (+, -, *) = "Make me a NEW result" — return by value.
   Like asking a calculator for 3+4: it produces a fresh "7."

Assignment (+=, -=, *=) = "Modify me in place" — return *this.
   Like updating your bank balance: same account, new total.

const T& parameter = "I'll look at it but I won't change it."
const member function = "I won't change myself either."

A pure mathematical operator should be a polite observer
of both operands.`,

        commonMistakes: [
          "❌ Returning by reference from operator+ (the result is a local — dangling!)",
          "❌ Forgetting `const` on the function — then `const Complex c; c+other;` won't compile",
          "❌ Returning the wrong type from operator== (must be bool, not int or T)",
          "❌ Modifying `other` (the parameter) — should be const",
          "❌ Defining == without != — inconsistent and surprising",
          "⚠️ operator+ implemented in terms of operator+= is good practice — DRY"
        ],

        memoryAid: `🎯 BINARY MEMBER SIGNATURE — THE CONST/CONST/CONST TRINITY:
   T operator+(const T& other) const;
              ─┬──        ─┬──   ─┬─
               │           │     └─ won't modify *this
               │           └─ rhs is read-only ref
               └─ won't modify rhs's value

🎯 RETURN TYPE BY OPERATOR:
   + - *      → return T (by value, new object)
   += -= *=   → return T& (by reference, *this for chaining)
   == != < >  → return bool`,

        exercises: [
          {
            type: "build",
            title: "Add and Compare Complex Numbers",
            learningGoal: "Overload binary + and == for a Complex class",

            description: `Implement two binary operator overloads for Complex:
1. operator+ — adds the real parts and imaginary parts separately
2. operator== — true iff both real AND imaginary parts match

Make BOTH the parameter and the function const-correct.`,

            scaffold: [
              "operator+ takes const Complex& and returns Complex by value",
              "operator+ should be marked const (doesn't modify *this)",
              "operator== returns bool, takes const Complex&, is const",
              "Return: Complex(real + other.real, imag + other.imag)"
            ],

            starter: `#include <iostream>
using namespace std;

class Complex {
private:
    double real, imag;
public:
    Complex(double r, double i) : real(r), imag(i) {}

    // TODO: Complex operator+(const Complex& other) const
    // TODO: bool    operator==(const Complex& other) const

    void print() const {
        cout << real << " + " << imag << "i";
    }
};

int main() {
    Complex a(1.5, 2.0);
    Complex b(0.5, 1.0);

    Complex sum = a + b;
    sum.print();
    cout << endl;

    Complex c(2.0, 3.0);
    cout << "sum == c? " << (sum == c ? "yes" : "no") << endl;
    cout << "sum == a? " << (sum == a ? "yes" : "no") << endl;
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Complex {
private:
    double real, imag;
public:
    Complex(double r, double i) : real(r), imag(i) {}

    Complex operator+(const Complex& other) const {
        return Complex(real + other.real, imag + other.imag);
    }

    bool operator==(const Complex& other) const {
        return real == other.real && imag == other.imag;
    }

    void print() const {
        cout << real << " + " << imag << "i";
    }
};

int main() {
    Complex a(1.5, 2.0);
    Complex b(0.5, 1.0);

    Complex sum = a + b;
    sum.print();
    cout << endl;

    Complex c(2.0, 3.0);
    cout << "sum == c? " << (sum == c ? "yes" : "no") << endl;
    cout << "sum == a? " << (sum == a ? "yes" : "no") << endl;
    return 0;
}`,

            selfExplain: [
              "Why does operator+ return Complex by value, not by reference?",
              "What error would you see if you removed the trailing const on operator+?",
              "Why is the parameter `const Complex& other` instead of just `Complex other`?",
              "What's the danger of using == on doubles in real code?"
            ],

            expected: "2 + 3i\nsum == c? yes\nsum == a? no\n"
          }
        ]
      },
      {
        id: "stream-operators",
        name: "Stream Operators (<< and >>)",
        difficulty: "advanced",

        concept: `STREAM OPERATORS are arguably the MOST COMMON overload.
They let you write:
   cout << myObj << endl;
   cin  >> myObj;

WHY THEY MUST BE NON-MEMBER
The left operand of 'cout << x' is 'cout' (an 'ostream'),
NOT your class. You can't add member functions to ostream.
So operator<< must be a free function (usually a friend).

THE STANDARD PATTERN

   class Person {
       string name;
       int age;
       friend ostream& operator<<(ostream& os, const Person& p);
       friend istream& operator>>(istream& is, Person& p);
   };

   ostream& operator<<(ostream& os, const Person& p) {
       os << p.name << " (" << p.age << ")";
       return os;          // ← REQUIRED for chaining
   }

   istream& operator>>(istream& is, Person& p) {
       is >> p.name >> p.age;
       return is;
   }

WHY RETURN os / is BY REFERENCE?
So you can CHAIN:
   cout << a << " " << b << endl;
   ↓ becomes
   ((((cout << a) << " ") << b) << endl);

Each call returns the stream, ready for the next one.
If you returned void, only the FIRST << would work.

THE PARAMETER ASYMMETRY
   <<  takes  const Person&    (we read it; don't modify)
   >>  takes        Person&    (we WRITE into it; must modify)

THE RETURN TYPE ASYMMETRY
   <<  returns  ostream&       (chain output)
   >>  returns  istream&       (chain input AND test failure)

The istream& return is also why 'if (cin >> x)' works —
it converts to bool via operator bool() on the stream.`,

        realWorldAnalogy: `🚌 CONVEYOR BELT:
Each << or >> is like dropping a package onto a conveyor belt
that's already moving. The belt (the stream) keeps going —
it doesn't stop after one drop. That's why each call returns
the stream: the belt keeps moving, the next package can land.

If << returned void, the belt would HALT after the first
package, and 'cout << a << b' would fail to compile.`,

        commonMistakes: [
          "❌ Returning void from operator<< — breaks chaining (cout << a << b fails)",
          "❌ Returning ostream by value (slicing, can't chain refs)",
          "❌ Making operator<< a member of YOUR class — can't, left operand is ostream",
          "❌ Forgetting `&` on the second parameter of >> (need to write into the object)",
          "❌ Marking the second param of >> const — can't write into a const",
          "❌ Defining the friend declaration but never defining the function → linker error",
          "⚠️ `using namespace std;` in a header where you reference ostream — bad practice"
        ],

        memoryAid: `🎯 THE STREAM OVERLOAD CHEAT SHEET:

ostream& operator<<(ostream& os, const T& obj) { os << ...; return os; }
istream& operator>>(istream& is,       T& obj) { is >> ...; return is; }

🎯 REMEMBER THE FOUR PARTS:
   1. Return stream BY REFERENCE  (chaining)
   2. First param is stream BY REFERENCE
   3. << uses CONST T& — read only
      >> uses       T& — write into it
   4. Always: return the stream at the end

🎯 "Stream operators are always non-member friends.
    Always return the stream. Always."`,

        exercises: [
          {
            type: "build",
            title: "Print and Read a Person",
            learningGoal: "Overload << and >> for a custom class",

            description: `Add stream operators to Person so this works:
   cout << p << endl;
   produces:    Alice (30)

Implement BOTH operator<< (for output) and operator>>
(reads name and age, in that order). Make them friends so
they can read the private name and age fields directly.`,

            scaffold: [
              "Inside Person, add friend declarations for both operators",
              "operator<< : print 'name (age)', return os",
              "operator>> : read is >> p.name >> p.age, return is",
              "Don't forget to RETURN the stream — it's required for chaining"
            ],

            starter: `#include <iostream>
#include <sstream>
#include <string>
using namespace std;

class Person {
private:
    string name;
    int age;
public:
    Person() : name(""), age(0) {}
    Person(const string& n, int a) : name(n), age(a) {}

    // TODO: friend ostream& operator<<(ostream& os, const Person& p);
    // TODO: friend istream& operator>>(istream& is, Person& p);
};

// TODO: define operator<<
// TODO: define operator>>

int main() {
    Person alice("Alice", 30);
    cout << alice << endl;          // expect: Alice (30)

    Person p;
    istringstream input("Bob 25");
    input >> p;
    cout << p << endl;              // expect: Bob (25)
    return 0;
}`,

            solution: `#include <iostream>
#include <sstream>
#include <string>
using namespace std;

class Person {
private:
    string name;
    int age;
public:
    Person() : name(""), age(0) {}
    Person(const string& n, int a) : name(n), age(a) {}

    friend ostream& operator<<(ostream& os, const Person& p);
    friend istream& operator>>(istream& is, Person& p);
};

ostream& operator<<(ostream& os, const Person& p) {
    os << p.name << " (" << p.age << ")";
    return os;          // chain!
}

istream& operator>>(istream& is, Person& p) {
    is >> p.name >> p.age;
    return is;          // chain & enables 'if (in >> p)'
}

int main() {
    Person alice("Alice", 30);
    cout << alice << endl;

    Person p;
    istringstream input("Bob 25");
    input >> p;
    cout << p << endl;
    return 0;
}`,

            selfExplain: [
              "Why must operator<< be a non-member here?",
              "Why does operator>> take Person& (non-const) but operator<< takes const Person&?",
              "What would `cout << a << b;` do if operator<< returned void?",
              "How does `if (cin >> p)` know whether the read succeeded?"
            ],

            expected: "Alice (30)\nBob (25)\n"
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  🌳 SECTION 5 — INHERITANCE  (Lesson 10, PDF §5)
  //
  //  Key Concept:
  //    Reuse code from another class — represents an "is-a" relationship.
  //      class Dog : public Animal   // Dog is an Animal
  //
  //  Types of Inheritance:
  //    • Single        → one parent
  //    • Multiple      → more than one parent
  //    • Multilevel    → chain
  //    • Hierarchical  → one parent, many children
  //
  //  Access Specifiers:
  //    public     — accessible everywhere
  //    protected  — accessible in derived classes
  //    private    — not accessible outside the class
  //
  //  Constructor Order (exam favorite!):
  //    1. Base constructor runs first
  //    2. Derived constructor runs next
  // ═══════════════════════════════════════════════════════════════════
  inheritance: {
    id: "inheritance",
    name: "Inheritance",
    icon: "🌳",
    color: "#8b5cf6",
    subtitle: "is-a relationships, base & derived classes - Lesson 10",
    concepts: [
      {
        id: "inheritance-basics",
        name: "Base & Derived Classes",
        difficulty: "intermediate",

        concept: `INHERITANCE = a new class (DERIVED) takes on the
properties and behaviors of an existing class (BASE).

It models an "is-a" relationship:
   • A Dog IS-A Animal
   • A Circle IS-A Shape
   • A SavingsAccount IS-A Account

WHY?
• REUSABILITY  — write the common parts once in the base
• EXTENSIBILITY — add new specialized classes without touching old code
• HIERARCHY    — code mirrors the natural structure of the problem

THE VOCABULARY
   Base class       = parent / superclass (the general one)
   Derived class    = child / subclass    (the specialized one)

SYNTAX:
   class Base { ... };
   class Derived : access-specifier Base { ... };

EXAMPLE — Animal → Dog
   class Animal {
   public:
       void eat();
       void sleep();
   };

   class Dog : public Animal {
   public:
       void bark();        // Dog adds its own behavior
   };

   Dog d;
   d.eat();    // ✅ inherited from Animal
   d.sleep();  // ✅ inherited from Animal
   d.bark();   // ✅ Dog's own

TYPES OF INHERITANCE (just terminology):
   SINGLE        — one base                  (Dog : Animal)
   MULTILEVEL    — chain                     (Puppy : Dog : Animal)
   HIERARCHICAL  — many derived from one     (Dog, Cat : Animal)
   MULTIPLE      — one derived, many bases   (Bat : Mammal, Flyer)
   HYBRID        — mix of the above`,

        realWorldAnalogy: `🌳 FAMILY TREE:
A child inherits eye color and a surname from a parent
without re-creating those traits from scratch.

The child still gets to be their own person — adding new
hobbies (bark()) on top of what they inherited (eat, sleep).

In the same way, Dog gets eat() and sleep() "for free"
from Animal and then layers bark() on top.`,

        commonMistakes: [
          "❌ Forgetting the access specifier: class Dog : Animal { } — defaults to PRIVATE inheritance!",
          "❌ Using inheritance for 'has-a' relationships (a Car HAS-A Engine — that's composition, not inheritance)",
          "❌ Forgetting to #include the base class header in the derived header",
          "❌ Trying to access PRIVATE members of the base from the derived class — they're inaccessible",
          "⚠️ Building deep hierarchies (5+ levels) — usually a sign of over-design"
        ],

        memoryAid: `🎯 THE INHERITANCE TEST: Is the relationship "is-a"?
   Dog IS-A Animal       ✅ inheritance
   Car HAS-A Engine      ❌ composition, NOT inheritance

🎯 SYNTAX MNEMONIC: "class Child : access Parent"
   class Dog : public Animal {
            ↑   ↑      ↑
        colon  who?    parent`,

        exercises: [
          {
            type: "build",
            title: "Build a Simple Animal → Dog Hierarchy",
            learningGoal: "Write a base class and a derived class with public inheritance",

            description: `Create a base class Animal with two PUBLIC methods:
   void eat()    → prints "Eating..."
   void sleep()  → prints "Sleeping..."

Create a derived class Dog : public Animal with one PUBLIC method:
   void bark()   → prints "Woof!"

In main(), create a Dog and call all three methods in this order:
   eat, sleep, bark.`,

            scaffold: [
              "Animal has its own methods — Dog doesn't redeclare them",
              "Use 'class Dog : public Animal' (don't forget public!)",
              "Dog inherits eat() and sleep() automatically",
              "Call them on the Dog object: d.eat(); d.sleep(); d.bark();"
            ],

            starter: `#include <iostream>
using namespace std;

// TODO: class Animal with eat() and sleep()


// TODO: class Dog : public Animal with bark()


int main() {
    Dog d;
    // TODO: call eat, sleep, bark
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Animal {
public:
    void eat()   { cout << "Eating..."   << endl; }
    void sleep() { cout << "Sleeping..." << endl; }
};

class Dog : public Animal {
public:
    void bark() { cout << "Woof!" << endl; }
};

int main() {
    Dog d;
    d.eat();
    d.sleep();
    d.bark();
    return 0;
}`,

            selfExplain: [
              "Why doesn't Dog need to declare eat() and sleep() itself?",
              "What's the 'is-a' relationship in this code?",
              "What would happen if you removed `public` before `Animal`?"
            ],

            expected: "Eating...\nSleeping...\nWoof!\n"
          }
        ]
      },

      {
        id: "inheritance-access-specifiers",
        name: "Access Specifiers in Inheritance",
        difficulty: "intermediate",

        concept: `The access specifier in 'class Derived : XXX Base'
controls how Base's members APPEAR in Derived.

   PRIVATE members of Base are ALWAYS inaccessible
   in Derived — no matter the inheritance type.
   (Use protected if Derived needs access.)

THE THREE INHERITANCE FLAVORS

1. PUBLIC inheritance  ← by far the most common
   Models "is-a"
   public    in Base → public    in Derived
   protected in Base → protected in Derived
   private   in Base → INACCESSIBLE

2. PROTECTED inheritance  ← rare
   Models "implemented in terms of" (loosely)
   public    in Base → protected in Derived
   protected in Base → protected in Derived
   private   in Base → INACCESSIBLE

3. PRIVATE inheritance  ← rare, often replaced by composition
   public    in Base → private   in Derived
   protected in Base → private   in Derived
   private   in Base → INACCESSIBLE
   The outside world can no longer see those members at all.

PROTECTED — THE "FAMILY-ONLY" SPECIFIER
   private    : only this class
   protected  : this class + any derived class
   public     : everyone

If you want a member to be hidden from outsiders but
SHARED with derived classes, mark it protected.

DEFAULT IF YOU FORGET
   class Derived : Base { };       // PRIVATE inheritance!
   struct Derived : Base { };      // PUBLIC  inheritance
That difference between class/struct trips beginners up.`,

        realWorldAnalogy: `🏠 HOUSE TOUR ANALOGY:
   PUBLIC inheritance    — front door wide open: guests see everything
                          the parent class meant to be seen.
   PROTECTED inheritance — guests can no longer come in;
                          only family members (further-derived classes) can.
   PRIVATE inheritance   — locked vault. Nothing's visible from outside.
                          The derived class uses Base internally
                          but doesn't advertise the relationship.`,

        commonMistakes: [
          "❌ Forgetting the access specifier — defaults to PRIVATE inheritance with `class`",
          "❌ Trying to access a private base member from the derived class",
          "❌ Using protected inheritance when you actually want public 'is-a'",
          "❌ Confusing MEMBER access (public:/private:) with INHERITANCE access (: public Base)",
          "⚠️ Marking everything protected 'just in case' — that breaks encapsulation"
        ],

        memoryAid: `🎯 THE TRUTH TABLE (you should be able to fill this in):
                  via PUBLIC   via PROTECTED   via PRIVATE
   public  base →  public        protected      private
   protect base →  protected     protected      private
   private base →   X              X              X

🎯 RULE OF THUMB:
   "is-a"            → public inheritance
   share-with-kids   → protected MEMBERS (not protected inheritance!)
   total hide        → composition (just hold a Base object) is usually
                       cleaner than private inheritance.`,

        exercises: [
          {
            type: "build",
            title: "Predict What Compiles",
            learningGoal: "Reason about access of inherited members",

            description: `You're given a Base with one public, one protected,
and one private member, and a Derived class that inherits PUBLICLY.

In main(), exactly TWO of the four lines below should compile.
Comment out the two that should NOT compile and explain why
in a one-line comment next to each.

Then run the program — it should print 1 and 2.`,

            scaffold: [
              "public member of Base → public in Derived (anyone can read)",
              "protected member → only Base / Derived can touch it (NOT main)",
              "private member of Base → never visible in Derived",
              "Inside a Derived method, you CAN read protected members"
            ],

            starter: `#include <iostream>
using namespace std;

class Base {
public:
    int pub = 1;
protected:
    int prot = 2;
private:
    int priv = 3;
};

class Derived : public Base {
public:
    int readProtected() { return prot; }   // legal: Derived sees protected
};

int main() {
    Derived d;
    cout << d.pub             << endl;     // (A)
    cout << d.prot            << endl;     // (B)
    cout << d.priv            << endl;     // (C)
    cout << d.readProtected() << endl;     // (D)
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Base {
public:
    int pub = 1;
protected:
    int prot = 2;
private:
    int priv = 3;
};

class Derived : public Base {
public:
    int readProtected() { return prot; }
};

int main() {
    Derived d;
    cout << d.pub             << endl;     // (A) ✅ public stays public
    // cout << d.prot         << endl;     // (B) ❌ protected — main() isn't Derived
    // cout << d.priv         << endl;     // (C) ❌ private to Base — never accessible
    cout << d.readProtected() << endl;     // (D) ✅ Derived method can see prot
    return 0;
}`,

            selfExplain: [
              "Why can readProtected() see `prot` but main() can't?",
              "What would change if the inheritance were `: protected Base`?",
              "Could you reach `priv` by making Derived a friend of Base? (yes — but that's a different mechanism)"
            ],

            expected: "1\n2\n"
          }
        ]
      },

      {
        id: "inheritance-constructors",
        name: "Constructors & Destructors in Derived Classes",
        difficulty: "intermediate",

        concept: `When you create a Derived object, C++ builds it
in TWO STAGES — base part first, then derived part.

CONSTRUCTION ORDER
   1. Base class constructor runs
   2. Derived class constructor runs

DESTRUCTION ORDER (reverse — like a stack):
   1. Derived class destructor runs
   2. Base class destructor runs

WHY THIS ORDER?
The derived class may rely on the base part already being
initialized when its constructor body runs. Symmetrically,
the derived part is torn down first because it might still
reference the base part.

PASSING ARGUMENTS TO THE BASE CONSTRUCTOR
You CAN'T call Base(...) inside the body — by then it's
already too late, the base is built. Use the INITIALIZER LIST:

   Derived(int x, int y) : Base(x) {
       // body — base is already initialized here
   }
                ↑
        initializer list — passes x to Base's constructor

INITIALIZER LIST IN GENERAL
The colon-list runs BEFORE the constructor body and is the
right place to:
   • Call the base class constructor
   • Initialize const members
   • Initialize reference members
   • Initialize members efficiently (no default-then-assign)

SYNTAX:
   ClassName(params) : member1(val1), member2(val2), Base(args) {
       // body
   }

WHAT IF YOU DON'T CALL BASE EXPLICITLY?
   • If Base has a default (no-arg) constructor, it runs automatically
   • If Base has NO default constructor, you MUST call Base(args)
     in the initializer list — otherwise the code won't compile.`,

        realWorldAnalogy: `🏗️ BUILDING A HOUSE:
You can't put up the second floor (Derived) before the
foundation (Base) exists. Construction goes bottom-up.

When you tear it down, you don't blow up the foundation
first while the second floor is still standing — you take
the top off first, then the bottom. Destruction goes top-down.

The initializer list is the CONTRACT you sign with the
foundation crew before construction starts:
"Here's the spec for the foundation — build it with these
dimensions, THEN I'll come build my floor on top."`,

        commonMistakes: [
          "❌ Trying to call Base(args) inside the constructor BODY — too late, base is already built",
          "❌ Forgetting to call Base(args) when Base has no default constructor → compile error",
          "❌ Assuming Derived's destructor must call ~Base() — it's automatic, don't do it manually",
          "❌ Initializing const/reference members in the body (illegal — must use initializer list)",
          "⚠️ Listing initializers in the WRONG ORDER — they execute in DECLARATION order, not list order"
        ],

        memoryAid: `🎯 ORDER MNEMONIC: "BASE FIRST, DERIVED LAST" — destructors flip it.
   BUILD:   Base ctor   →  Derived ctor
   TEAR:    Derived dtor →  Base dtor   (reverse — LIFO, like a stack)

🎯 INITIALIZER LIST PATTERN:
   Derived(params) : Base(stuff), member1(x), member2(y) {
                     ↑↑↑↑↑↑↑↑↑↑   ↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑↑
                     base first   then your own members

🎯 "If a member is const or a reference, the ONLY place
    you can initialize it is the initializer list."`,

        exercises: [
          {
            type: "build",
            title: "Trace the Construction Order",
            learningGoal: "See the order ctors and dtors run with inheritance",

            description: `Create a class Base whose constructor prints "Base built"
and whose destructor prints "Base destroyed".

Create class Derived : public Base whose constructor prints
"Derived built" and whose destructor prints "Derived destroyed".

In main(), create ONE Derived object inside { } scope so it
goes out of scope before main returns.

Predict the output BEFORE you run it. Then verify.`,

            scaffold: [
              "The constructor body runs AFTER the base is fully constructed",
              "The destructor body runs BEFORE the base is destroyed",
              "Use { Derived d; } so destruction happens at the }"
            ],

            starter: `#include <iostream>
using namespace std;

// TODO: class Base with ctor + dtor that print


// TODO: class Derived : public Base with ctor + dtor that print


int main() {
    {
        // TODO: create a Derived object here
    }
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Base {
public:
    Base()  { cout << "Base built"     << endl; }
    ~Base() { cout << "Base destroyed" << endl; }
};

class Derived : public Base {
public:
    Derived()  { cout << "Derived built"     << endl; }
    ~Derived() { cout << "Derived destroyed" << endl; }
};

int main() {
    {
        Derived d;
    }   // d goes out of scope here — destructors fire
    return 0;
}`,

            selfExplain: [
              "Why does Base print first on construction but last on destruction?",
              "What would happen if Base needed an int argument? How would Derived pass it?",
              "If you put `Derived d;` outside the inner { }, when would the destructors run?"
            ],

            expected: "Base built\nDerived built\nDerived destroyed\nBase destroyed\n"
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  🦎 SECTION 6 — POLYMORPHISM  (Lesson 11, PDF §6)
  //
  //  Key Concept:  same function name → different behavior.
  //
  //  Compile-Time Polymorphism:
  //    • Function overloading
  //    • Operator overloading
  //
  //  Runtime Polymorphism (IMPORTANT — exam staple):
  //    Requires:
  //      1. Inheritance
  //      2. virtual keyword in the base class
  //      3. Function override in derived class
  //
  //    Example:
  //      Animal* a = new Dog();
  //      a->speak();   // calls Dog's version (decided at runtime)
  //
  //  Why it matters: used in plugins, APIs, UI systems.
  // ═══════════════════════════════════════════════════════════════════
  polymorphism: {
    id: "polymorphism",
    name: "Polymorphism",
    icon: "🦎",
    color: "#ec4899",
    subtitle: "One interface, many behaviors - virtual & override",
    concepts: [
      {
        id: "polymorphism-basics",
        name: "What Polymorphism Is",
        difficulty: "intermediate",

        concept: `POLYMORPHISM = "one action, behaving differently
depending on the object."

The same call — a->speak(), shape->draw(), btn->onClick() —
produces different behavior depending on what TYPE of object
is actually behind the pointer.

Same interface. Different behavior. Decided at run time.

WHY DOES THIS MATTER?
Without polymorphism, you'd write code like:

   if      (animal.type == "Dog")  cout << "Woof";
   else if (animal.type == "Cat")  cout << "Meow";
   else if (animal.type == "Cow")  cout << "Moo";
   // …forever, every time you add a new animal

With polymorphism, you write ONCE:

   animal->speak();           // Dog says "Woof"; Cat says "Meow"

Adding a new animal means writing a new class — NO if-chain
to update. That's the whole point.

TWO KINDS OF POLYMORPHISM IN C++
1. COMPILE-TIME (a.k.a. static polymorphism)
   • Function overloading        — int add(int,int) vs add(double,double)
   • Operator overloading        — Lesson 9
   • Templates                   — Lesson 2
   • Decided at compile time. Fast. No runtime cost.

2. RUN-TIME (a.k.a. dynamic polymorphism)  ← this lesson
   • Inheritance + virtual functions + base class pointer/reference
   • The right function is picked WHILE THE PROGRAM IS RUNNING
   • Mechanism: DYNAMIC DISPATCH (via the vtable, under the hood)

THE THREE INGREDIENTS YOU MUST HAVE
   1. Inheritance hierarchy
   2. Function declared 'virtual' in the base class
   3. Call through a Base* (pointer) or Base& (reference)

Miss any of those and polymorphism quietly degrades into
plain old function calls.`,

        realWorldAnalogy: `▶️ THE "PLAY" BUTTON:
Click ▶️ in Spotify  → music plays
Click ▶️ in Netflix  → video plays
Click ▶️ in a game   → game resumes

Same button (same interface), different behavior depending
on what app it lives in (which object is behind it).

The button doesn't care WHAT plays — it just shouts "PLAY!"
and each app handles it its own way. That's polymorphism.`,

        commonMistakes: [
          "❌ Confusing function overloading (compile-time) with virtual functions (run-time)",
          "❌ Calling virtual functions through a value (Animal a = ...) instead of a pointer/reference — slicing!",
          "❌ Forgetting `virtual` on the base function — derived's version won't dispatch",
          "❌ Thinking polymorphism is automatic from inheritance — you also need virtual + Base*",
          "⚠️ Adding a switch on type to a polymorphic class — that defeats the purpose"
        ],

        memoryAid: `🎯 THE THREE INGREDIENTS — miss one and it's not polymorphic:
   1️⃣ Inheritance       (Dog : public Animal)
   2️⃣ virtual           (in the BASE class)
   3️⃣ Base* or Base&    (call site)

🎯 COMPILE-TIME vs RUN-TIME:
   Compile-time: compiler picks the function (overloads, templates)
   Run-time   :  the running program picks the function (virtual + Base*)

🎯 THE TEST: "Could I add a new derived class without touching
   the call site?"  If yes → polymorphism is doing its job.`,

        exercises: [
          {
            type: "build",
            title: "Spot Polymorphism vs Overloading",
            learningGoal: "Tell run-time and compile-time polymorphism apart",

            description: `Below are four tiny snippets. For each, decide whether it
demonstrates COMPILE-TIME polymorphism, RUN-TIME polymorphism,
or NEITHER. Write your one-word answer in the comment above each.

Then make snippet (D) actually be run-time polymorphic by adding
exactly one keyword somewhere — and run it.`,

            scaffold: [
              "Overloading by argument types → compile-time",
              "Templates → compile-time",
              "Inheritance + virtual + Base* → run-time",
              "Inheritance ALONE without virtual → NEITHER (it's a normal call, no dispatch)"
            ],

            starter: `#include <iostream>
using namespace std;

// (A) Answer: ?
int    f(int x)    { return x; }
double f(double x) { return x; }

// (B) Answer: ?
template <typename T> T g(T x) { return x; }

// (C) Answer: ?
struct Base1 { void hi() { cout << "Base"; } };
struct Deriv1 : Base1 { void hi() { cout << "Deriv"; } };

// (D) Answer: ? — make this run-time polymorphic with ONE keyword.
struct Animal { void speak() { cout << "Animal "; } };
struct Cow : Animal { void speak() { cout << "Moo "; } };

int main() {
    Animal* a = new Cow();
    a->speak();          // we want this to print "Moo "
    delete a;
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

// (A) compile-time  — overloading by parameter type
int    f(int x)    { return x; }
double f(double x) { return x; }

// (B) compile-time  — templates
template <typename T> T g(T x) { return x; }

// (C) NEITHER       — inheritance alone, no virtual = normal call (hiding)
struct Base1 { void hi() { cout << "Base"; } };
struct Deriv1 : Base1 { void hi() { cout << "Deriv"; } };

// (D) run-time      — added 'virtual' to Animal::speak
struct Animal { virtual void speak() { cout << "Animal "; } };
struct Cow : Animal { void speak() { cout << "Moo "; } };

int main() {
    Animal* a = new Cow();
    a->speak();          // prints "Moo " thanks to virtual + Animal*
    delete a;
    return 0;
}`,

            selfExplain: [
              "Why does adding `virtual` to Animal::speak change what `a->speak()` prints?",
              "If you wrote `Animal a = Cow();` (no pointer), would virtual still help?",
              "Why is (C) called 'hiding' and not polymorphism?"
            ],

            expected: "Moo "
          }
        ]
      },

      {
        id: "virtual-functions",
        name: "Virtual Functions & override",
        difficulty: "intermediate",

        concept: `A VIRTUAL FUNCTION is a member function declared in the
base class with the keyword 'virtual'. It tells the compiler:

   "When this function is called through a base pointer
    or reference, look at the ACTUAL object's type — not
    the pointer's type — to decide which version to run."

Without 'virtual', the compiler picks the function based on
the POINTER type (static binding). With 'virtual', it picks
based on the OBJECT type (dynamic binding).

EXAMPLE — Animal hierarchy

   class Animal {
   public:
       virtual void speak() { cout << "Generic animal sound"; }
   };

   class Dog : public Animal {
   public:
       void speak() override { cout << "Woof!"; }
   };

   class Cat : public Animal {
   public:
       void speak() override { cout << "Meow!"; }
   };

THE 'override' KEYWORD (C++11+)
'override' is a SAFETY NET. It tells the compiler:

   "I intend this function to override a virtual function
    from a base class. Yell at me if it doesn't."

   void speak() override;   // ✅ if Base has virtual speak()
   void speke() override;   // ❌ compile error — typo caught!

Without override, the typo silently creates a NEW function
that hides the base's version. With override, the compiler
catches it. Always use override.

WHAT MAKES IT AN OVERRIDE (vs hiding)?
   1. Base function is declared virtual
   2. Derived function has the SAME signature (name + params + const-ness)
   3. Derived function is called through a Base* or Base&

If signatures differ, you're HIDING (last topic), not overriding —
which is why override is helpful: it catches accidental hiding.

VIRTUAL DESTRUCTORS — A CRUCIAL DETAIL
   class Animal {
   public:
       virtual ~Animal();   // ← ALWAYS make destructors virtual in base classes!
   };

If you delete a Derived through an Animal*, a non-virtual
destructor only runs ~Animal() — leaking everything Derived
allocated. Virtual destructor fixes this.`,

        realWorldAnalogy: `🎤 KARAOKE NIGHT:
The MC says: "Now — sing your song!" (the function call)
Each performer (object) sings their OWN song:
   Alice: "Bohemian Rhapsody"
   Bob:   "Don't Stop Believin'"

The MC didn't say "Alice, sing Bohemian Rhapsody." They said
"sing" — each performer decided what that means for them.

That's a virtual function: the BASE class declares the request;
each DERIVED class decides what 'singing' means for it.

The 'override' keyword is the performer holding up a sign that
says "Yes, I'm answering the MC's call" — so if you accidentally
walk on stage when the MC asked for a different act, security
(the compiler) escorts you out.`,

        commonMistakes: [
          "❌ Forgetting `virtual` on the base function — overrides won't dispatch",
          "❌ Mismatching the signature (different param types or missing const) — that's hiding, not overriding",
          "❌ Forgetting `override` — typo'd function names silently become new functions",
          "❌ Non-virtual destructor in a base class — leaks resources when deleting through Base*",
          "⚠️ Marking every function virtual 'just in case' — has runtime + design cost",
          "⚠️ Calling virtual functions from a constructor or destructor — they don't dispatch the way you expect"
        ],

        memoryAid: `🎯 VIRTUAL = "ASK THE OBJECT"
   Without virtual: compiler asks the POINTER type
   With    virtual: compiler asks the OBJECT type at runtime

🎯 OVERRIDE = "PROMISE WITH PROOF"
   Tells the compiler: "I'm overriding a base virtual."
   If you're wrong (typo, wrong sig), compiler error — no silent bugs.

🎯 THE TWO RULES YOU'LL FORGET:
   1. Put 'virtual' in BASE
   2. Put 'override' in DERIVED
   (and please make destructors virtual in any class with virtual functions)`,

        exercises: [
          {
            type: "build",
            title: "Implement Animal → Dog, Cat",
            learningGoal: "Write a virtual function and override it in two derived classes",

            description: `Build the Animal / Dog / Cat hierarchy from the polymorphism guide:

  Animal::speak()  → "Animal sound"     (must be virtual)
  Dog::speak()     → "Woof!"            (override)
  Cat::speak()     → "Meow!"            (override)

In main(), create an Animal* pointing to a Dog and another
pointing to a Cat. Call speak() through each pointer.

Don't forget delete (and a virtual destructor in Animal!).`,

            scaffold: [
              "virtual void speak() in Animal — that's what enables dispatch",
              "void speak() override in Dog and Cat — same signature as base",
              "Animal* a1 = new Dog();  Animal* a2 = new Cat();",
              "Make Animal's destructor virtual to clean up safely",
              "End with delete a1; delete a2;"
            ],

            starter: `#include <iostream>
using namespace std;

// TODO: class Animal with virtual speak() and virtual destructor


// TODO: class Dog : public Animal — overrides speak()


// TODO: class Cat : public Animal — overrides speak()


int main() {
    Animal* a1 = nullptr;   // TODO: point at a new Dog
    Animal* a2 = nullptr;   // TODO: point at a new Cat

    // TODO: call speak() through each, with a newline after each

    // TODO: delete both
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void speak() { cout << "Animal sound"; }
    virtual ~Animal() {}                          // virtual dtor — important!
};

class Dog : public Animal {
public:
    void speak() override { cout << "Woof!"; }
};

class Cat : public Animal {
public:
    void speak() override { cout << "Meow!"; }
};

int main() {
    Animal* a1 = new Dog();
    Animal* a2 = new Cat();

    a1->speak(); cout << endl;
    a2->speak(); cout << endl;

    delete a1;
    delete a2;
    return 0;
}`,

            selfExplain: [
              "Why is `virtual` written in Animal but optional to repeat in Dog/Cat?",
              "What would `a1->speak()` print if you removed `virtual` from Animal?",
              "Why is the virtual destructor important here even though Dog/Cat don't allocate anything yet?"
            ],

            expected: "Woof!\nMeow!\n"
          }
        ]
      },

      {
        id: "runtime-polymorphism",
        name: "Run-Time Polymorphism in Action",
        difficulty: "advanced",

        concept: `The KILLER FEATURE of polymorphism shows up when you
process a COLLECTION of mixed types through ONE base pointer.

   Animal* zoo[] = { new Dog(), new Cat(), new Cow(), new Dog() };

   for (Animal* a : zoo) {
       a->speak();          // each one speaks its own way
   }

The loop body doesn't care — and doesn't NEED to know — what
kind of animal each pointer points to. C++ figures it out at
run time and dispatches the right speak() for each.

Add a Lion class tomorrow? Drop it into the array. The loop
keeps working. ZERO changes to the calling code.

WHY THIS WORKS: DYNAMIC DISPATCH (the vtable, briefly)
Every class with virtual functions has a hidden table — the
VTABLE — that maps function names to actual code addresses.
Each object carries a pointer to its class's vtable.

When you call a->speak(), C++:
   1. Follows a's vtable pointer
   2. Looks up speak in the table
   3. Jumps to the address stored there

That's a tiny bit slower than a direct call (~one extra
indirection), but it's what gives you the "decided at run time"
behavior. You don't write any of this — the compiler does.

THE SLICING TRAP — call by VALUE breaks polymorphism
   Animal a = Dog();     // ← copies only the Animal part of Dog!
   a.speak();            // calls Animal::speak — Dog's part was SLICED off

Polymorphism only works through Base* or Base& — never by value.

PURE VIRTUAL FUNCTIONS & ABSTRACT CLASSES
A pure virtual is declared with '= 0':

   class Shape {
   public:
       virtual double area() const = 0;     // pure virtual
   };

That makes Shape ABSTRACT — you can't create a Shape directly.
Only its derived classes (Circle, Square…) that implement
area() can be instantiated. Useful when the base concept
doesn't have a sensible default behavior.`,

        realWorldAnalogy: `🎯 THE TV REMOTE:
You don't need a different remote for every brand. The
"power" button on a universal remote calls the right power
sequence for whatever TV is in front of it — the remote
holds a Base* (a generic TV), and each TV brand IS-A TV
that knows how to power on in its own way.

Slicing is what happens if you somehow rip the brand-specific
chip OUT of the TV and try to use just the generic shell —
you've lost the special parts. That's why polymorphism
demands pointers/references, not values.`,

        commonMistakes: [
          "❌ SLICING: passing or storing derived objects BY VALUE through a Base type — derived data is lost",
          "❌ Forgetting to delete heap-allocated objects through Base* (memory leak)",
          "❌ Using Base* without a virtual destructor → ~Derived() never runs → leaks",
          "❌ Trying to instantiate an abstract class (any pure virtual = 0 in it)",
          "⚠️ Using raw new/delete in modern C++ — unique_ptr<Animal> is safer once you learn it"
        ],

        memoryAid: `🎯 THE COLLECTION PATTERN — the payoff of polymorphism:
   Base* arr[] = { new Derived1(), new Derived2(), ... };
   for (Base* p : arr) p->doIt();        // each does its own thing

🎯 SLICING RULE: "POINTER OR REFERENCE — never by value."
   Animal*    p = new Dog();   ✅
   Animal&    r = *p;          ✅
   Animal     a = Dog();       ❌ sliced!

🎯 ABSTRACT CLASSES use '= 0':
   virtual T func() = 0;    // pure virtual — no body required
   Class with any pure virtual = abstract = can't instantiate.`,

        exercises: [
          {
            type: "build",
            title: "Polymorphic Zoo",
            learningGoal: "Loop through mixed derived objects via a base pointer array",

            description: `Build a tiny zoo:
   Animal::speak()   virtual,  prints "Animal"
   Dog::speak()      override, prints "Woof"
   Cat::speak()      override, prints "Meow"
   Cow::speak()      override, prints "Moo"

In main(), create an array of Animal* containing one Dog,
one Cat, and one Cow IN THAT ORDER.

Loop through the array and call speak() on each (one per line).
Then delete each pointer.

Bonus: notice that the loop body never mentions Dog/Cat/Cow.`,

            scaffold: [
              "Mark Animal::speak as virtual — and give Animal a virtual destructor",
              "Each derived class: void speak() override { cout << \"...\"; }",
              "Animal* zoo[3] = { new Dog(), new Cat(), new Cow() };",
              "for (Animal* a : zoo) { a->speak(); cout << endl; }",
              "Then loop again and delete each pointer (or do it in the same loop)"
            ],

            starter: `#include <iostream>
using namespace std;

// TODO: Animal (virtual speak + virtual dtor)


// TODO: Dog : public Animal


// TODO: Cat : public Animal


// TODO: Cow : public Animal


int main() {
    // TODO: Animal* zoo[3] = { new Dog(), new Cat(), new Cow() };

    // TODO: range-for to call speak() on each

    // TODO: delete each pointer

    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void speak() { cout << "Animal"; }
    virtual ~Animal() {}
};

class Dog : public Animal {
public:
    void speak() override { cout << "Woof"; }
};

class Cat : public Animal {
public:
    void speak() override { cout << "Meow"; }
};

class Cow : public Animal {
public:
    void speak() override { cout << "Moo"; }
};

int main() {
    Animal* zoo[3] = { new Dog(), new Cat(), new Cow() };

    for (Animal* a : zoo) {
        a->speak();
        cout << endl;
    }

    for (Animal* a : zoo) {
        delete a;
    }
    return 0;
}`,

            selfExplain: [
              "Why does the loop body work without knowing the actual types of the objects?",
              "What would happen if you stored `Animal zoo[3]` (by value) and assigned Dog/Cat/Cow to them?",
              "If Animal::speak were '= 0' (pure virtual), what would change about Animal?",
              "Why is the virtual destructor essential when we delete through Animal*?"
            ],

            expected: "Woof\nMeow\nMoo\n"
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  ❓ SECTION 7 — CONCEPT QUESTIONS TO REVIEW  (PDF §7)
  //
  //  The PDF lists 8 questions you must be able to ANSWER IN YOUR OWN
  //  WORDS. The MCQ section of the exam paraphrases these. Each one
  //  below is its own concept — explanation + analogy + recall drill.
  //
  //  The 8 PDF questions:
  //    Q1. What is operator overloading?
  //    Q2. Why do we need constructors/destructors?
  //    Q3. What is inheritance and why use it?
  //    Q4. What is polymorphism?
  //    Q5. Difference between compile-time and runtime polymorphism?
  //    Q6. What does virtual do?
  //    Q7. Difference between dot and arrow?
  //    Q8. What is the Rule of Three?
  // ═══════════════════════════════════════════════════════════════════
  conceptQuestions: {
    id: "conceptQuestions",
    name: "Concept Questions (PDF Section 7)",
    icon: "❓",
    color: "#9333ea",
    subtitle: "The 8 PDF questions you must be able to explain — one concept each",
    concepts: [
      {
        id: "cq1-operator-overloading",
        name: "Q1. What is operator overloading?",
        difficulty: "beginner",

        concept: `Operator overloading means TEACHING C++ operators (+, -, ==,
<<, >>, etc.) to work with YOUR classes — the same way they
already work with built-in types like int and double.

You write a function whose NAME is "operator" followed by the
symbol. That function defines what the operator does for your
class.

   class Money {
     int cents;
   public:
     Money operator+(const Money& other) const {
       return Money{ cents + other.cents };
     }
   };

   Money a, b, c;
   c = a + b;       // calls a.operator+(b)

WHY:  c = a + b   reads naturally.
      c = a.add(b) does the same thing — but reads worse.

The exam wants you to know: it's a FUNCTION with a special name.
Nothing magical. The compiler just rewrites a + b into the call.`,

        realWorldAnalogy: `🔌 ADAPTERS:
A USB-C-to-USB-A adapter doesn't change what the device does —
it just lets you plug it into a port that wasn't built for it.

Operator overloading is the same: you're not inventing new
behavior, you're letting your custom type plug into syntax
(+, ==, <<) that was originally built for ints and doubles.`,

        commonMistakes: [
          "❌ Thinking operator overloading creates new operators (you can only redefine existing ones)",
          "❌ Forgetting it's just a function with a special name",
          "❌ Confusing it with FUNCTION overloading (different functions with the same name + different params)",
          "⚠️ Overloading operators in ways that DON'T match their normal meaning (e.g. operator+ that subtracts)"
        ],

        memoryAid: `🎯 ONE-LINE ANSWER FOR THE EXAM:
   "Operator overloading is defining a function named
    operator<symbol> so that built-in operators work with
    objects of my class."

🎯 KEY WORDS to drop into a written answer:
   • function with a special name
   • redefine, not create
   • makes code more readable
   • compile-time polymorphism`,

        exercises: [
          {
            type: "explain",
            title: "Answer Q1 in Your Own Words",
            learningGoal: "Articulate operator overloading without quoting the textbook",

            description: `Pretend a classmate just asked: "What is operator
overloading?" Type a 2-4 sentence answer in the editor below
that you would actually say out loud. No code needed.

Hit it from THREE angles:
   1. WHAT it is (a function with a special name)
   2. WHY we use it (readability)
   3. ONE concrete example (operator+ on a class)

This is exactly the kind of short-answer question the MCQ
section paraphrases. If you can write it cleanly here, you
can pick the right MCQ option in 5 seconds.`,

            scaffold: [
              "Sentence 1: What it is (function with special name)",
              "Sentence 2: Why it matters (readability / makes objects feel built-in)",
              "Sentence 3: One concrete example (e.g. Money + Money)"
            ],

            starter: `// Type your 2-4 sentence answer here as a comment block.
// Example skeleton:
//
// Operator overloading is ...
// We use it because ...
// For example, if I have a class Money, I can write ...

`,

            solution: `// Operator overloading lets you define a function named
// operator<symbol> so that C++ operators like +, -, ==, <<
// work with objects of your own class. The compiler rewrites
// a + b into a.operator+(b), so it's really just a function
// with a special name.
//
// We use it for readability: c = a + b reads better than
// c = a.add(b), especially for math-like classes.
//
// Example: a Money class can overload operator+ to add two
// Money objects together and return a new Money.`,

            selfExplain: [
              "Could you give your answer without using the words 'function' or 'compiler'? Try it.",
              "Why is operator+ usually a MEMBER function but operator<< is usually NOT? (hint: left operand)",
              "Is operator overloading compile-time or runtime polymorphism?"
            ],

            expected: "Your own 2-4 sentence explanation."
          }
        ]
      },

      {
        id: "cq2-ctor-dtor",
        name: "Q2. Why do we need constructors/destructors?",
        difficulty: "beginner",

        concept: `CONSTRUCTOR — a special function that runs AUTOMATICALLY
when an object is created.
   Job:  initialize the object's data members so it's "born ready."
   Without one, your members hold whatever garbage was in memory.

DESTRUCTOR — a special function that runs AUTOMATICALLY
when the object dies (goes out of scope, or is deleted).
   Job:  release anything the object owns — heap memory, file
         handles, network sockets — before it disappears.
   Without one (when needed), you leak resources.

   class Buffer {
     int* data;
   public:
     Buffer(int n)  { data = new int[n]; }   // constructor
     ~Buffer()      { delete[] data; }       // destructor
   };

The KEY word in both definitions is "automatically." You don't
call them by name. The compiler inserts the call for you when
the object is born and when it dies.

WHY WE NEED THEM:
   • Guarantees an object is in a valid state from line 1.
   • Guarantees cleanup happens — even if an exception is thrown.
   • Removes a whole category of bugs (uninitialized memory,
     forgotten cleanup) from your code.`,

        realWorldAnalogy: `🏠 MOVING IN AND MOVING OUT:
   Constructor = move-in checklist (turn on power, unpack,
                 fill the fridge — the place is now livable).
   Destructor  = move-out checklist (turn off power, return
                 keys, take out trash — leave it clean).

If you skipped move-in, you'd be sitting in a dark empty
apartment. If you skipped move-out, the next tenant gets
stuck with your mess. Either way: trouble.`,

        commonMistakes: [
          "❌ Calling the constructor manually (you don't — it runs automatically)",
          "❌ Forgetting to free what new allocated → memory leak",
          "❌ Writing a destructor that does nothing useful (don't add empty ones)",
          "⚠️ Forgetting 'virtual' on a base class destructor → derived parts don't get cleaned up"
        ],

        memoryAid: `🎯 ONE-LINE ANSWERS FOR THE EXAM:
   "A constructor automatically initializes a new object's data."
   "A destructor automatically releases the object's resources."

🎯 KEY WORDS to drop into a written answer:
   • automatic / automatically called
   • initialize vs release
   • runs at object creation / destruction
   • prevents leaks and uninitialized state`,

        exercises: [
          {
            type: "explain",
            title: "Answer Q2 in Your Own Words",
            learningGoal: "Explain why ctors/dtors exist, in plain language",

            description: `Pretend you're explaining this to someone who's only
done Python — they've never had to think about destructors.
Type a 3-5 sentence answer that covers:

   1. What a constructor does (and when it runs)
   2. What a destructor does (and when it runs)
   3. ONE concrete reason we need them (initialization OR cleanup)

This is a near-certain MCQ question. Get it crisp.`,

            scaffold: [
              "Define constructor + when it runs",
              "Define destructor + when it runs",
              "Give one concrete consequence of NOT having them"
            ],

            starter: `// Your 3-5 sentence answer:
//
// A constructor ...
// A destructor ...
// We need them because ...

`,

            solution: `// A constructor is a special function that runs
// automatically when an object is created. Its job is to
// initialize the object's data members so it's in a valid
// state right away.
//
// A destructor is a special function that runs automatically
// when the object is destroyed. Its job is to release any
// resources the object owns — heap memory, files, sockets.
//
// We need both because they GUARANTEE setup and cleanup
// happen. Without a constructor, members hold garbage.
// Without a destructor, resources leak when the object dies.`,

            selfExplain: [
              "If your class has no 'new', do you still need to write a destructor? Why or why not?",
              "Why does the destructor run BEFORE the memory is freed, not after?",
              "What's the difference between a default constructor and a parameterized constructor?"
            ],

            expected: "Your own clear explanation."
          }
        ]
      },

      {
        id: "cq3-inheritance-why",
        name: "Q3. What is inheritance and why use it?",
        difficulty: "beginner",

        concept: `Inheritance is a way for one class (the DERIVED class) to
AUTOMATICALLY get all the public/protected members of another
class (the BASE class), then add or specialize them.

   class Animal {
   public:
     void eat() { cout << "om nom"; }
   };

   class Dog : public Animal {
   public:
     void bark() { cout << "woof"; }
   };

   Dog d;
   d.eat();    // inherited from Animal
   d.bark();   // defined on Dog itself

Notice: Dog didn't redefine eat(). It got it for free.

WHY USE IT:
   1. CODE REUSE — write shared logic once, reuse in many classes.
   2. MODELING — captures real-world "is-a" relationships.
        Dog is-a Animal. Manager is-a Employee.
   3. POLYMORPHISM — base pointers can hold any derived object,
        which enables runtime polymorphism (Q4).

The 1-second test for inheritance: can you say "X is-a Y"
with a straight face?
   "Dog is-a Animal" ✓ → inheritance fits
   "Engine is-a Car"  ✗ → that's COMPOSITION, not inheritance`,

        realWorldAnalogy: `👨‍👦 GENETICS:
You inherited eye color, height range, and a thousand
biological "default settings" from your parents — automatically,
without paperwork. You also have your own traits on top.

C++ inheritance is the same: the derived class gets all the
parent's stuff for free, then layers on its own additions.`,

        commonMistakes: [
          "❌ Using inheritance for 'has-a' relationships (Car has-a Engine — use composition, not inheritance)",
          "❌ Inheriting just to share two methods → use a helper function or composition",
          "❌ Forgetting ': public Base' in the class declaration → no inheritance happens",
          "⚠️ Deep inheritance chains (5+ levels) → fragile, hard to maintain. Prefer shallow hierarchies."
        ],

        memoryAid: `🎯 ONE-LINE ANSWER FOR THE EXAM:
   "Inheritance lets a derived class reuse the members of a
    base class to model an is-a relationship — for code reuse
    and to enable polymorphism."

🎯 KEY WORDS to drop into a written answer:
   • is-a relationship
   • code reuse
   • base / derived
   • enables polymorphism`,

        exercises: [
          {
            type: "explain",
            title: "Answer Q3 in Your Own Words",
            learningGoal: "Define inheritance + give two solid reasons to use it",

            description: `Type a 3-5 sentence answer covering:

   1. WHAT inheritance is (one class reusing another's members)
   2. The "is-a" test (in your own words)
   3. TWO concrete benefits (code reuse + polymorphism)

Bonus: include a 2-line code example with 'class X : public Y'.`,

            scaffold: [
              "Definition: derived class gets base class's members",
              "The is-a test (Dog is-a Animal works; Car has-a Engine doesn't)",
              "Two reasons: code reuse + enables runtime polymorphism"
            ],

            starter: `// Your answer to Q3:
//
// Inheritance is ...
// We use it when X is-a Y, like ...
// The two main benefits are ... and ...
//
// Example:
// class Dog : public Animal { ... };

`,

            solution: `// Inheritance is when one class (the derived class)
// automatically gets all the public and protected members
// of another class (the base class), and can then add or
// override its own members on top.
//
// You use it for "is-a" relationships: Dog is-a Animal,
// Manager is-a Employee. If you can't say "X is-a Y" with
// a straight face, use composition instead.
//
// The two big benefits are CODE REUSE (write shared logic
// once) and POLYMORPHISM (a base pointer can hold any
// derived object).
//
// Example:
//   class Dog : public Animal { void bark(); };`,

            selfExplain: [
              "Why is 'is-a' the test, and not 'has the same methods'?",
              "What's the difference between public, protected, and private inheritance?",
              "Why does deep inheritance (5+ levels) cause problems in real code?"
            ],

            expected: "Your own crisp explanation with the is-a test included."
          }
        ]
      },

      {
        id: "cq4-polymorphism",
        name: "Q4. What is polymorphism?",
        difficulty: "intermediate",

        concept: `Polymorphism literally means "many forms." In C++, it means:

   ONE function call → DIFFERENT behavior, depending on the
   actual object type at the moment of the call.

   class Animal {
   public:
     virtual void speak() { cout << "..."; }
   };
   class Dog : public Animal {
   public:
     void speak() override { cout << "Woof"; }
   };
   class Cat : public Animal {
   public:
     void speak() override { cout << "Meow"; }
   };

   Animal* a = new Dog();
   a->speak();        // prints "Woof"

   a = new Cat();
   a->speak();        // prints "Meow"

The pointer's TYPE is Animal* — but the OBJECT it points to
is a Dog or a Cat. Thanks to polymorphism (and 'virtual'),
the call dispatches to the right version automatically.

WHY IT MATTERS:
   You can write code that works on Animal* and have it
   correctly handle every animal type — even ones you'll
   add LATER without changing the original code.

This is the core of plugin systems, UI toolkits, and APIs.`,

        realWorldAnalogy: `🎤 "GIVE ME 30 SECONDS":
A talk-show host says "Give me 30 seconds" to whoever is
on stage. The MUSICIAN sings. The COMEDIAN tells a joke.
The CHEF demos a recipe.

Same instruction. Different behavior — based on WHO is
actually on stage, not on what the host expects.

That's polymorphism: the call ("speak", "give me 30 sec")
is the same. The behavior changes based on the actual
object behind it.`,

        commonMistakes: [
          "❌ Forgetting the 'virtual' keyword → no runtime polymorphism, base version always runs",
          "❌ Calling speak() on an Animal VALUE (slicing) instead of through a pointer/reference",
          "❌ Confusing function overloading (compile-time) with virtual dispatch (runtime)",
          "⚠️ Forgetting 'virtual' on the destructor → derived destructor won't run when deleted via base*"
        ],

        memoryAid: `🎯 ONE-LINE ANSWER FOR THE EXAM:
   "Polymorphism means one function call can behave
    differently depending on the actual object type — most
    commonly through virtual functions and base pointers."

🎯 KEY WORDS to drop into a written answer:
   • many forms / one call, different behavior
   • virtual + override
   • base pointer, derived object
   • runtime dispatch`,

        exercises: [
          {
            type: "explain",
            title: "Answer Q4 in Your Own Words",
            learningGoal: "Define polymorphism with a working mental model",

            description: `Type a 3-5 sentence answer covering:

   1. The literal meaning of polymorphism ("many forms")
   2. What "one call, different behavior" means in code
   3. The MECHANISM: base pointer + virtual function + override

Don't quote the textbook. Use your own words.`,

            scaffold: [
              "Plain-English definition (one call, different behavior)",
              "How C++ does it: virtual + override + base pointer",
              "Why it's useful (extend code without modifying old code)"
            ],

            starter: `// Your answer to Q4:
//
// Polymorphism means ...
// In C++ we get it by ...
// It's useful because ...

`,

            solution: `// Polymorphism literally means "many forms." In C++,
// it means a single function call can dispatch to different
// implementations based on the actual type of the object,
// not the type of the pointer or reference.
//
// We get it by marking the base class function 'virtual',
// overriding it in derived classes, and calling it through
// a base-class pointer or reference.
//
// It's useful because we can write code that works on any
// future subclass without changing the original code —
// that's the foundation of plugin systems, UI toolkits,
// and most real-world OOP design.`,

            selfExplain: [
              "What happens to polymorphism if you remove the 'virtual' keyword?",
              "Why does polymorphism require a POINTER or REFERENCE, not a value?",
              "What's the difference between polymorphism and overloading?"
            ],

            expected: "Your own clear explanation."
          }
        ]
      },

      {
        id: "cq5-compile-vs-runtime",
        name: "Q5. Compile-time vs runtime polymorphism?",
        difficulty: "intermediate",

        concept: `Both are forms of polymorphism — one call, many behaviors.
The difference is WHEN the choice is made.

═══════════════════════════════════════════════════════════
COMPILE-TIME (static) polymorphism
═══════════════════════════════════════════════════════════
   • Decided when the program is COMPILED.
   • Examples: function overloading, operator overloading,
     templates.
   • Fast — no runtime cost. The compiler picks the function.
   • Inflexible — can't change the choice while running.

   void print(int);
   void print(double);
   print(5);     // compiler picks print(int) NOW

═══════════════════════════════════════════════════════════
RUNTIME (dynamic) polymorphism
═══════════════════════════════════════════════════════════
   • Decided while the program is RUNNING.
   • Requires: inheritance + 'virtual' in the base + override.
   • Slightly slower (one indirection through the vtable).
   • Flexible — same line of code can call Dog::speak today
     and Cat::speak tomorrow, depending on the actual object.

   Animal* a = ...;
   a->speak();   // which speak()? Decided at RUNTIME based
                 //   on what 'a' actually points to.

═══════════════════════════════════════════════════════════
THE RULE OF THUMB:
   • Same operation, fixed set of types known up front?
       → compile-time (overloading / templates).
   • Same operation, types not known until runtime
     (or extensible by other code)?
       → runtime (virtual functions).`,

        realWorldAnalogy: `🍔 ORDERING FOOD:

COMPILE-TIME = pre-set meal combos at the counter.
You point to combo #3, and EXACTLY what's in #3 is decided
right there — fast, no surprises, no flexibility.

RUNTIME = a buffet line.
You walk through with a tray. What ends up on the tray
depends on which station you stop at — decided as you go,
flexibly, but with the small overhead of walking the line.`,

        commonMistakes: [
          "❌ Saying templates are runtime polymorphism (they're compile-time)",
          "❌ Forgetting that operator/function overloading is polymorphism at all (it is — the compile-time kind)",
          "❌ Saying runtime polymorphism doesn't need inheritance (it does — base/derived + virtual)",
          "⚠️ Assuming runtime polymorphism is 'better' — it has a cost and isn't always the right tool"
        ],

        memoryAid: `🎯 ONE-LINE ANSWERS FOR THE EXAM:
   COMPILE-TIME: "function/operator overloading and templates;
                  the compiler picks the version."
   RUNTIME:      "virtual functions called through a base
                  pointer/reference; the program picks the
                  version while running."

🎯 EXAM TELL:
   • Sees the words "overload" or "template" → compile-time
   • Sees the words "virtual", "override", or "Base*" → runtime`,

        exercises: [
          {
            type: "explain",
            title: "Answer Q5 in Your Own Words",
            learningGoal: "Distinguish the two flavors of polymorphism with examples",

            description: `Type a 4-6 sentence answer that:

   1. States the KEY difference (when the choice is made)
   2. Gives ONE example of compile-time polymorphism
   3. Gives ONE example of runtime polymorphism
   4. Names the trade-off (speed vs flexibility)

This is the most-likely MCQ question of the eight. Drill it.`,

            scaffold: [
              "Lead with the timing difference (compile vs run)",
              "Compile-time example (overloading / templates)",
              "Runtime example (virtual + base ptr)",
              "Trade-off line (speed vs flexibility)"
            ],

            starter: `// Your answer to Q5:
//
// Compile-time and runtime polymorphism differ in ...
//
// Compile-time examples include ...
// Runtime example: ...
//
// Trade-off: ...

`,

            solution: `// Compile-time and runtime polymorphism differ in WHEN
// the function choice is made. Compile-time is decided
// while the code is being compiled; runtime is decided
// while the program is executing.
//
// Compile-time examples: function overloading and operator
// overloading. The compiler sees the argument types and
// picks the right version directly.
//
// Runtime example: a virtual function called through a base
// pointer (Animal* a = new Dog(); a->speak();). The program
// looks up the right version through the vtable at runtime.
//
// Trade-off: compile-time is faster but rigid; runtime is
// slightly slower but flexible and extensible.`,

            selfExplain: [
              "Why is operator overloading compile-time even though it 'feels' polymorphic?",
              "What's the runtime cost of virtual? Where does it come from?",
              "Could the same problem be solved with either form? When would you pick which?"
            ],

            expected: "Your own clear distinction with examples."
          }
        ]
      },

      {
        id: "cq6-virtual",
        name: "Q6. What does virtual do?",
        difficulty: "intermediate",

        concept: `'virtual' is a keyword you put on a member function in a
BASE class. It tells the compiler:

   "When this function is called through a pointer or reference,
    look at the ACTUAL OBJECT at runtime to decide which version
    to call — not the pointer's static type."

Without 'virtual', the compiler picks the function based on the
pointer's TYPE (static dispatch). With 'virtual', it picks based
on the actual OBJECT (dynamic dispatch).

   class Animal {
   public:
     virtual void speak() { cout << "Animal"; }   // virtual!
   };
   class Dog : public Animal {
   public:
     void speak() override { cout << "Woof"; }
   };

   Animal* a = new Dog();
   a->speak();    // "Woof"  — because of 'virtual'

If you remove 'virtual':
   a->speak();    // "Animal" — picked from pointer's TYPE

HOW IT WORKS (just enough for the exam):
   Each class with virtual functions has a hidden table called
   the VTABLE. Each object has a hidden pointer to that table.
   At runtime, a->speak() reads the vtable to find the right
   function. That's "one indirection" — fast, but not free.

KEY RULES:
   • Put 'virtual' in the BASE class.
   • Put 'override' in derived classes (compiler-checked).
   • Make destructors 'virtual' whenever you delete via Base*.`,

        realWorldAnalogy: `📞 PHONE FORWARDING:
A non-virtual function is like calling a landline — it always
rings the SAME phone (the one matching the pointer's type).

A virtual function is like calling a number with forwarding
turned on — the call gets routed to whichever phone the OWNER
is actually using right now (the real object's type).

Same number you dial. Different phone rings.`,

        commonMistakes: [
          "❌ Putting 'virtual' only in the derived class — it MUST be in the base for dispatch to work",
          "❌ Forgetting 'virtual' on a destructor when deleting via Base* → derived destructor doesn't run",
          "❌ Marking 'static' functions virtual (not allowed — virtual is per-object)",
          "⚠️ Calling a virtual function FROM a constructor → dispatch goes to the base version, not the override"
        ],

        memoryAid: `🎯 ONE-LINE ANSWER FOR THE EXAM:
   "virtual tells C++ to dispatch the function call based on
    the actual object type at runtime, not the pointer type
    at compile time."

🎯 THE EXAM-TRAP CHECKLIST:
   ✓ virtual keyword in BASE class declaration
   ✓ override keyword in DERIVED class
   ✓ Call through Base* or Base& (NOT a value — slicing!)
   ✓ Base destructor is also virtual when using new/delete`,

        exercises: [
          {
            type: "explain",
            title: "Answer Q6 in Your Own Words",
            learningGoal: "Explain what virtual does and where it has to go",

            description: `Type a 3-5 sentence answer covering:

   1. WHAT 'virtual' does (enables runtime dispatch)
   2. WHERE it goes (in the base class declaration)
   3. WHAT changes if you remove it (one short sentence)

Bonus credit: mention the virtual destructor rule.`,

            scaffold: [
              "Define virtual in plain English",
              "Where it's placed (base class)",
              "Effect of REMOVING it (call goes to base version)",
              "(bonus) virtual destructor rule"
            ],

            starter: `// Your answer to Q6:
//
// The virtual keyword ...
// You put it in ...
// Without virtual, ...

`,

            solution: `// The virtual keyword tells C++ to use runtime dispatch
// for a member function. When you call that function through
// a base pointer or reference, the program looks at the actual
// object at runtime and picks the right version — even if the
// pointer's type is the base class.
//
// You place 'virtual' in the BASE class's function declaration.
// Derived classes then mark their version with 'override'.
//
// Without 'virtual', the compiler picks the function based on
// the pointer's static type, so a Base* pointing to a Derived
// would still call the Base version.
//
// Bonus: always mark a base destructor virtual when you'll
// delete derived objects through a Base* — otherwise the
// derived destructor won't run.`,

            selfExplain: [
              "Why can't constructors be virtual?",
              "If a base function is virtual, do derived overrides also need to say 'virtual'? (no — but 'override' is recommended)",
              "What is the vtable, and why does it cost one extra indirection per call?"
            ],

            expected: "Your own crisp explanation."
          }
        ]
      },

      {
        id: "cq7-dot-vs-arrow",
        name: "Q7. Difference between dot and arrow?",
        difficulty: "beginner",

        concept: `Both . and -> access a member of an object. The difference
is what's on the LEFT side.

   .   →  use when you have an OBJECT (or a reference)
   ->  →  use when you have a POINTER

   Student s;
   s.display();          // dot — s is an object

   Student* p = &s;
   p->display();          // arrow — p is a pointer
   (*p).display();        // exactly the same as p->display()

In fact, p->display() is shorthand for (*p).display().
The arrow first dereferences the pointer (turns it into the
object) and THEN uses dot. Two steps in one symbol.

WHEN YOU'LL USE EACH:
   • Stack-allocated objects        → dot
   • References (Type& r)           → dot  (a reference acts like the object)
   • Pointers (Type* p)             → arrow
   • Heap-allocated via new         → arrow (because new returns a pointer)
   • 'this' inside a member function → arrow (this is a pointer)

That last one is the most common exam trap:

   class Foo {
     int x;
   public:
     void set(int x) { this->x = x; }   // this is a pointer → arrow
   };`,

        realWorldAnalogy: `📦 ADDRESSED PACKAGE vs PACKAGE IN HAND:

   .   = the package is in your hand. Open it directly.
   ->  = you have an ADDRESS on a slip of paper. Go to the
         address first, THEN open the package there.

The arrow does two things in one motion: "go to the address,
then open the box." That's why it exists — it's faster to
type than (*p).method() every single time.`,

        commonMistakes: [
          "❌ Using . on a pointer → compile error",
          "❌ Using -> on an object → compile error",
          "❌ Forgetting that references use DOT, even though they 'feel' like pointers",
          "⚠️ Forgetting 'this->' inside a member when a parameter shadows a member name"
        ],

        memoryAid: `🎯 ONE-LINE ANSWER FOR THE EXAM:
   "Dot accesses members of an object; arrow accesses members
    through a pointer. p->x is shorthand for (*p).x."

🎯 THE 1-SECOND RULE:
   Look at the LEFT side.
      Object or reference   →  use .
      Pointer (or 'this')   →  use ->

🎯 THE TWO-STEP TRICK:
   Whenever you see ->, mentally rewrite it as (*).
   p->x  is the same as  (*p).x
   This makes the symbol stop feeling magical.`,

        exercises: [
          {
            type: "explain",
            title: "Answer Q7 in Your Own Words",
            learningGoal: "Distinguish dot from arrow with the LEFT-SIDE rule",

            description: `Type a 2-4 sentence answer covering:

   1. The LEFT-side rule (object → dot, pointer → arrow)
   2. The shorthand identity (p->x == (*p).x)
   3. ONE example of each in 1 line of code

Then below the answer, write THREE lines of code:
   - one that uses dot
   - one that uses arrow
   - one that uses 'this->' inside a member function`,

            scaffold: [
              "Left-side rule",
              "p->x is shorthand for (*p).x",
              "3-line code example (dot / arrow / this->)"
            ],

            starter: `// Your answer to Q7:
//
// The dot operator ...
// The arrow operator ...
// p->x is shorthand for ...

// Three example lines:
// Student s;
// s.display();           // dot

// Student* p = &s;
// p->display();          // arrow

// Inside a member function:
// this->x = x;           // this is a pointer

`,

            solution: `// The dot operator (.) accesses a member of an object or
// reference. The arrow operator (->) accesses a member
// through a pointer.
//
// p->x is shorthand for (*p).x — the arrow first
// dereferences the pointer and then applies the dot.
//
// You decide which to use by looking at the LEFT side: if
// it's an object, use dot; if it's a pointer (including
// the 'this' pointer inside a member function), use arrow.

// Examples:
//   Student s;        s.display();     // dot
//   Student* p = &s;  p->display();    // arrow
//   void Foo::set(int x) { this->x = x; }  // this is a pointer`,

            selfExplain: [
              "Why does 'this' use arrow, not dot?",
              "What error do you get if you write s->display() when s is a Student object (not a pointer)?",
              "References use dot — why? (Hint: a reference IS the object, just under another name.)"
            ],

            expected: "Your own explanation + the 3 code lines."
          }
        ]
      },

      {
        id: "cq8-rule-of-three",
        name: "Q8. What is the Rule of Three?",
        difficulty: "advanced",

        concept: `The RULE OF THREE says:

   If your class needs to define ANY ONE of these three:
      1. Destructor
      2. Copy constructor
      3. Copy assignment operator

   ...then it almost certainly needs to define ALL THREE.

WHY THE RULE EXISTS:
The compiler auto-generates ALL THREE of those for you. The
auto-generated versions copy each member directly — which is
fine for ints and other built-ins.

But if your class manages a RAW RESOURCE (a pointer to heap
memory, a file handle, etc.), the auto-generated copy does a
SHALLOW copy: both the original and the copy end up pointing
to the same memory. Then:

   • When the first object dies, its destructor frees the memory.
   • When the second object dies, its destructor tries to free
     the SAME memory again → CRASH.

   class Buffer {
     int* data;
   public:
     Buffer(int n) { data = new int[n]; }
     ~Buffer()     { delete[] data; }   // ← we wrote ONE
     // ... so we MUST also write:
     // Buffer(const Buffer& other);            // copy ctor
     // Buffer& operator=(const Buffer& other); // copy assign
   };

The fix: write all three to perform a DEEP copy — allocate
new memory and copy the contents element-by-element, so each
object owns its own data.

(Modern C++ adds a "Rule of Five" for move constructor and
move assignment, but the PDF only requires the classic Rule
of Three.)`,

        realWorldAnalogy: `🔑 SHARED HOUSE KEY:
The auto-generated copy is like making a duplicate house key
and giving it to a roommate. Both of you can use the same
house — convenient, until one of you "throws away the house"
when leaving (the destructor frees the memory).

The DEEP copy is like building each roommate their own
identical house. Now when one of them leaves and demolishes
their house, the other one's house is fine.`,

        commonMistakes: [
          "❌ Writing only the destructor when your class uses 'new' → first copy + delete crashes",
          "❌ Doing a shallow copy and assuming it's fine 'because it compiles'",
          "❌ Forgetting to delete the OLD memory in operator= before assigning new memory → leak",
          "❌ Forgetting self-assignment check in operator= (if (this == &other) return *this;)",
          "⚠️ Skipping the Rule of Three because 'I don't see the bug yet' — the bug is timing-dependent"
        ],

        memoryAid: `🎯 ONE-LINE ANSWER FOR THE EXAM:
   "If a class manages a resource and defines a destructor,
    copy constructor, OR copy assignment operator, it should
    define all three — otherwise shallow copies cause crashes
    or leaks."

🎯 TRIGGER:
   Class uses 'new' or owns a raw resource? → Rule of Three.

🎯 OPERATOR= CHECKLIST (the trickiest of the three):
   1. if (this == &other) return *this;   // self-assign check
   2. delete[] data;                      // free old memory
   3. data = new T[other.size];           // allocate new
   4. copy elements                       // deep copy
   5. return *this;                       // chaining`,

        exercises: [
          {
            type: "explain",
            title: "Answer Q8 in Your Own Words",
            learningGoal: "Explain the Rule of Three and the bug it prevents",

            description: `Type a 4-6 sentence answer that covers:

   1. WHAT the Rule of Three says (all three together)
   2. WHEN it triggers (class manages a resource)
   3. THE BUG it prevents (shallow copy → double-delete)
   4. WHAT 'deep copy' means

This is the highest-difficulty question on the PDF list,
and the most likely place exam tests will trip you up.`,

            scaffold: [
              "State the rule (all three together)",
              "When it applies (raw resource / new[])",
              "The shallow-copy bug (double-delete crash)",
              "Deep copy as the fix"
            ],

            starter: `// Your answer to Q8:
//
// The Rule of Three says ...
// It applies when ...
// If you don't follow it, ...
// The fix is to ...

`,

            solution: `// The Rule of Three says: if your class needs to define
// any one of the destructor, copy constructor, or copy
// assignment operator, it should define all three.
//
// It applies when your class manages a raw resource — most
// commonly heap memory allocated with 'new'.
//
// If you only define the destructor and let the compiler
// auto-generate copy operations, the compiler-generated
// copies do a SHALLOW copy: two objects share the same
// pointer. When both go out of scope, both destructors run
// 'delete' on the same memory and the program crashes
// (double-free).
//
// The fix is a DEEP copy: in your copy constructor and
// copy assignment operator, allocate new memory and copy
// the contents element-by-element so each object owns its
// own resource.`,

            selfExplain: [
              "Why must operator= delete the OLD memory before allocating new memory?",
              "What's the self-assignment trap, and how does 'if (this == &other) return *this;' fix it?",
              "What's the difference between Rule of Three and Rule of Five? When does the Five-version matter?"
            ],

            expected: "Your own thorough explanation including the double-delete bug."
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  🔬 SECTION 8 — CODE TRACING PRACTICE  (PDF §8 — VERY IMPORTANT)
  //
  //  The PDF says you must be able to:
  //    1. Predict output
  //    2. Follow execution step-by-step
  //    3. Identify errors
  //
  //  This section drills exactly those three skills. Each concept is
  //  ONE classic exam trap from Lessons 6-11; the exercise gives you
  //  short code and asks you to predict the output before peeking.
  //
  //  THE TRACING METHOD (use it on every exercise here):
  //    1. List every variable in a column.
  //    2. Walk the code top-to-bottom, ONE LINE AT A TIME.
  //    3. After each line, update the values that changed.
  //    4. Every cout call → write what gets printed.
  //    5. Every function call → start a NEW small table for its
  //       locals; throw it away when the function returns.
  // ═══════════════════════════════════════════════════════════════════
  codeTracing: {
    id: "codeTracing",
    name: "Code Tracing Practice (PDF Section 8)",
    icon: "🔬",
    color: "#0891b2",
    subtitle: "Predict output, follow execution, identify errors — no compiler",
    concepts: [
      {
        id: "trace-pass-by-ref",
        name: "Trap 1. Pass-by-Reference vs Pass-by-Value",
        difficulty: "beginner",

        concept: `THE TRAP:
Does a change inside a function affect the caller's variable?
Look at the parameter type:

   void f(int x)    → pass-by-VALUE       (function gets a COPY)
   void f(int& x)   → pass-by-REFERENCE   (function works on the ORIGINAL)
   void f(int* x)   → pass-by-POINTER     (also affects original, but
                                            you must pass &var and use *x)

Pass-by-VALUE:
   The function gets its own copy. Changes inside the function
   are local — they vanish when the function returns.

Pass-by-REFERENCE:
   The parameter is just another name for the caller's variable.
   Changes inside the function are visible OUTSIDE.

THE SINGLE CHARACTER THAT CHANGES EVERYTHING:
   The '&' on the parameter type. Miss it and your prediction
   is wrong by exactly one printed line.

EXAM TIP:
   When tracing, FIRST highlight every parameter. Mark each one
   "VAL", "REF", or "PTR". Then predict.`,

        realWorldAnalogy: `📋 PHOTOCOPY vs ORIGINAL:
   Pass-by-value     = you hand the function a PHOTOCOPY of
                       the document. They scribble on the copy.
                       Your original is untouched.
   Pass-by-reference = you hand them the ORIGINAL document.
                       Their scribbles are on YOUR paper.

That single '&' is what decides whether they got a photocopy
or the real thing.`,

        commonMistakes: [
          "❌ Reading 'int&' as 'int and' — it means 'reference to int'",
          "❌ Assuming all parameters can be modified outside the function (only refs and pointers can)",
          "❌ Confusing pass-by-reference (int&) with the address-of operator (&var) — same symbol, different role",
          "⚠️ When tracing, forgetting to draw a NEW frame for the function's locals"
        ],

        memoryAid: `🎯 THE 1-SECOND PARAMETER CHECK:
   int x   → COPY    (caller unchanged)
   int& x  → ALIAS   (caller changed)
   int* x  → POINTER (caller changed via *x)

🎯 IF YOU SEE '&' AFTER THE TYPE → assume the function CAN
   modify the caller's variable. Now check whether it does.`,

        exercises: [
          {
            type: "trace",
            title: "Predict the Output: Mixed Refs and Values",
            learningGoal: "Tell which variables change after each function returns",

            description: `Trace this program LINE BY LINE without running it.
Build a table with columns: a, b, c. Update values as you go.
Predict EVERY line of output.

Type your predicted output (one line per cout) in a comment
block, then reveal the solution.`,

            scaffold: [
              "addOne takes int (VALUE) — local change, no effect outside",
              "doubleIt takes int& (REFERENCE) — caller's var IS modified",
              "swap takes two int& — both caller's vars swapped",
              "Trace top-to-bottom; update a, b, c after each call"
            ],

            starter: `#include <iostream>
using namespace std;

void addOne(int x)        { x = x + 1; }
void doubleIt(int& x)     { x = x * 2; }
void swap(int& x, int& y) { int t = x; x = y; y = t; }

int main() {
    int a = 5, b = 10, c = 20;

    addOne(a);
    cout << "after addOne:   a=" << a << endl;

    doubleIt(b);
    cout << "after doubleIt: b=" << b << endl;

    swap(a, c);
    cout << "after swap:     a=" << a << " c=" << c << endl;

    return 0;
}

// Predict the output here:
// after addOne:   a=?
// after doubleIt: b=?
// after swap:     a=? c=?
`,

            solution: `// Trace:
//   a=5, b=10, c=20
//   addOne(a)    → x is a COPY. a stays 5.
//   doubleIt(b)  → x is a REFERENCE to b. b becomes 20.
//   swap(a, c)   → both refs. a was 5, c was 20.
//                  After: a=20, c=5.
//
// OUTPUT:
//   after addOne:   a=5
//   after doubleIt: b=20
//   after swap:     a=20 c=5`,

            selfExplain: [
              "What if addOne were declared as 'void addOne(int& x)'? What changes?",
              "Why does swap need TWO references, not just one?",
              "If we passed pointers instead, what would the call sites look like?"
            ],

            expected: "after addOne:   a=5\nafter doubleIt: b=20\nafter swap:     a=20 c=5\n"
          }
        ]
      },

      {
        id: "trace-ctor-order",
        name: "Trap 2. Constructor & Destructor Order (Inheritance)",
        difficulty: "intermediate",

        concept: `THE RULE:

   Constructors run BASE → DERIVED  (top-down)
   Destructors  run DERIVED → BASE  (bottom-up, reverse order)

Why? An object is BUILT from the foundation up (you can't
construct the Dog parts before the Animal parts they sit on),
and TORN DOWN top-first (you remove the Dog scaffolding
before dismantling the foundation underneath).

   class Animal {
   public:
     Animal()  { cout << "Animal ctor\\n"; }
     ~Animal() { cout << "Animal dtor\\n"; }
   };

   class Dog : public Animal {
   public:
     Dog()  { cout << "Dog ctor\\n"; }
     ~Dog() { cout << "Dog dtor\\n"; }
   };

   { Dog d; }   // d goes out of scope at the }

OUTPUT:
   Animal ctor    ← base built first
   Dog ctor       ← then derived
   Dog dtor       ← derived destroyed first
   Animal dtor    ← then base

EXAM TRAP:
   Be careful with multiple objects in a row. Each object
   builds top-down then waits. They tear down in REVERSE
   order at the end of the scope.`,

        realWorldAnalogy: `🏗️ BUILDING A HOUSE:
   Constructors:  pour foundation → frame walls → put on roof
   Destructors:   remove roof → tear down walls → break up foundation

You always build BOTTOM-UP and demolish TOP-DOWN. Otherwise
you're trying to put on the roof before the walls are up,
or break up the foundation while the house is still standing
on it.`,

        commonMistakes: [
          "❌ Predicting destructor order matches constructor order (it's REVERSED)",
          "❌ Forgetting that base-class CONSTRUCTORS run before any derived-class code",
          "❌ Confusing scope-end destruction order with declaration order (LIFO: last declared, first destroyed)",
          "⚠️ Forgetting 'virtual' on the base destructor → if you delete via Base*, the derived dtor never runs"
        ],

        memoryAid: `🎯 THE B-D / D-B MNEMONIC:
   Build:    Base → Derived       (bottom-up construction)
   Destroy:  Derived → Base       (top-down demolition)

🎯 FOR MULTIPLE OBJECTS IN ONE SCOPE:
   { Dog d1; Dog d2; }
   ctor order: d1.Animal, d1.Dog, d2.Animal, d2.Dog
   dtor order: d2.Dog, d2.Animal, d1.Dog, d1.Animal   (LIFO!)`,

        exercises: [
          {
            type: "trace",
            title: "Predict the Output: Two Dogs in One Scope",
            learningGoal: "Get the LIFO destructor order right with multiple objects",

            description: `This program creates TWO Dog objects in the same scope,
then they go out of scope when main() ends. Predict every
line of output IN THE EXACT ORDER it prints.

Hint: there are 8 cout lines total — 4 ctors, 4 dtors.`,

            scaffold: [
              "Each Dog construction prints 2 lines: Animal then Dog",
              "At end of main, dtors run in REVERSE declaration order (d2 before d1)",
              "Each Dog destruction prints 2 lines: Dog then Animal"
            ],

            starter: `#include <iostream>
using namespace std;

class Animal {
public:
    Animal()  { cout << "Animal ctor" << endl; }
    ~Animal() { cout << "Animal dtor" << endl; }
};

class Dog : public Animal {
public:
    Dog()  { cout << "Dog ctor" << endl; }
    ~Dog() { cout << "Dog dtor" << endl; }
};

int main() {
    Dog d1;
    Dog d2;
    cout << "--- end of main ---" << endl;
    return 0;
}

// Predict the output (8 lines + 1 marker = 9 total):
//
//
`,

            solution: `// d1 born:    Animal ctor / Dog ctor
// d2 born:    Animal ctor / Dog ctor
// marker:     --- end of main ---
// d2 dies:    Dog dtor / Animal dtor      ← LIFO: d2 first
// d1 dies:    Dog dtor / Animal dtor
//
// OUTPUT:
//   Animal ctor
//   Dog ctor
//   Animal ctor
//   Dog ctor
//   --- end of main ---
//   Dog dtor
//   Animal dtor
//   Dog dtor
//   Animal dtor`,

            selfExplain: [
              "Why is destruction LIFO (last-in-first-out) for objects in the same scope?",
              "If d1 had been declared inside an inner { ... } block, when would its destructor run?",
              "What changes if Dog inherits PRIVATELY from Animal? (Hint: ctor/dtor order is the same.)"
            ],

            expected: "Animal ctor\nDog ctor\nAnimal ctor\nDog ctor\n--- end of main ---\nDog dtor\nAnimal dtor\nDog dtor\nAnimal dtor\n"
          }
        ]
      },

      {
        id: "trace-virtual-dispatch",
        name: "Trap 3. Virtual vs Non-Virtual Dispatch",
        difficulty: "intermediate",

        concept: `THE TRAP:
A SINGLE 'virtual' keyword changes which function gets called.

   class Base {
   public:
     void f()         { cout << "Base::f"; }   // NOT virtual
     virtual void g() { cout << "Base::g"; }   // virtual
   };
   class Derived : public Base {
   public:
     void f()         { cout << "Derived::f"; }
     void g() override{ cout << "Derived::g"; }
   };

   Base* p = new Derived();
   p->f();      // ??
   p->g();      // ??

ANSWER:
   p->f() prints "Base::f"      ← NO virtual → picked by pointer's TYPE
   p->g() prints "Derived::g"   ← virtual    → picked by ACTUAL OBJECT

The pointer's TYPE is Base*. Without virtual, the compiler
sees Base* and locks in Base::f at COMPILE TIME.

With virtual, the compiler emits a runtime lookup that
goes through the vtable to find the right version based
on what 'p' actually points to RIGHT NOW.

THIS IS THE #1 OUTPUT-PREDICTION TRAP ON THE EXAM.`,

        realWorldAnalogy: `🎭 STAGE NAME vs REAL NAME:
   Non-virtual call = announce the STAGE NAME (the role
                      written on the playbill — Base).
   Virtual call    = announce the REAL NAME of whoever
                      actually walks on stage (Derived,
                      even though the playbill says Base).

The 'virtual' keyword is a special instruction to the
announcer: "ignore the playbill — say who's actually here."`,

        commonMistakes: [
          "❌ Assuming derived's version always wins (only true with 'virtual')",
          "❌ Putting 'virtual' on the DERIVED function — it must be on the BASE for dispatch to work",
          "❌ Confusing 'override' (compiler-checked safety net) with the dispatch mechanism (that's 'virtual')",
          "⚠️ Slicing: 'Base b = derivedObj;' COPIES only the Base part — virtual won't help"
        ],

        memoryAid: `🎯 THE TWO-CHARACTER RULE:
   No 'virtual' on base function → pointer TYPE wins
   'virtual' on base function    → actual OBJECT wins

🎯 EXAM PREDICTION CHECKLIST:
   1. Is the function 'virtual' in the BASE class? (yes/no)
   2. Are we calling through a POINTER or REFERENCE?
   3. If both yes → use the actual object's version.
   4. Otherwise → use the static (compile-time) type.`,

        exercises: [
          {
            type: "trace",
            title: "Predict the Output: Mixed Virtual / Non-Virtual",
            learningGoal: "Apply the virtual-dispatch rule to four different calls",

            description: `Predict each line of output. There are 4 calls.
Two functions, two different access patterns.

For each call, ask: is the function virtual? Are we using
a pointer? That answers the prediction.`,

            scaffold: [
              "name() is NOT virtual → pointer type wins",
              "speak() IS virtual → actual object wins",
              "Call through obj (value) → use the value's static type",
              "Call through p (Base*) → check virtual"
            ],

            starter: `#include <iostream>
using namespace std;

class Animal {
public:
    void name()         { cout << "Animal name" << endl; }
    virtual void speak(){ cout << "Animal speak" << endl; }
};

class Dog : public Animal {
public:
    void name()          { cout << "Dog name" << endl; }
    void speak() override{ cout << "Dog speak" << endl; }
};

int main() {
    Dog d;
    Animal* p = &d;

    p->name();    // ?
    p->speak();   // ?
    d.name();     // ?
    d.speak();    // ?

    return 0;
}

// Predict 4 lines of output:
//
//
//
//
`,

            solution: `// p->name()  → name() NOT virtual, pointer type is Animal* → "Animal name"
// p->speak() → speak() IS virtual, object is Dog          → "Dog speak"
// d.name()   → calling on Dog directly                     → "Dog name"
// d.speak()  → calling on Dog directly                     → "Dog speak"
//
// OUTPUT:
//   Animal name
//   Dog speak
//   Dog name
//   Dog speak`,

            selfExplain: [
              "What changes if we make name() virtual too? (All four lines say 'Dog ...')",
              "What if we wrote 'Animal a = d;' and called a.speak()? (Slicing — prints Animal speak.)",
              "Could we make speak() pure virtual? What would Animal become then?"
            ],

            expected: "Animal name\nDog speak\nDog name\nDog speak\n"
          }
        ]
      },

      {
        id: "trace-overload-return",
        name: "Trap 4. Operator Overload Return Type",
        difficulty: "intermediate",

        concept: `THE TRAP:
A common operator overload bug is RETURNING THE WRONG TYPE,
or modifying the operand instead of returning a fresh value.

For binary 'arithmetic' operators (+, -, *, /):
   Return a NEW object BY VALUE.
   Take the right-hand side as 'const T&'.
   Mark the function 'const'.

   T operator+(const T& other) const {
       return T(value + other.value);   // NEW object
   }

For COMPOUND assignment (+=, -=, *=, /=):
   Modify *this and return *this BY REFERENCE.

   T& operator+=(const T& other) {
       value += other.value;
       return *this;
   }

EXAM TRAP — predicting OUTPUT, not declaring functions:
The exam will show you a + b and ask what happens. If the
overload is wrong (e.g. modifies 'this' instead of returning
a new object), you have to spot the bug from the OUTPUT.

Watch for:
   • Did 'a' change after 'a + b'? It shouldn't (operator+ is const).
   • Does 'cout << (a + b)' print as expected?
   • Does the return type match what's being assigned?`,

        realWorldAnalogy: `🍰 RECIPE vs MEAL PREP:
   operator+ should be like a recipe that uses ingredients
   to PRODUCE A NEW DISH. The flour and sugar (a and b) are
   unchanged afterward.

   A buggy operator+ that modifies 'this' is like a recipe
   that EATS THE FLOUR while making the cake. Now you have
   no flour and an unpredictable cake.`,

        commonMistakes: [
          "❌ Returning by reference from operator+ (the new object goes out of scope → dangling)",
          "❌ Modifying *this inside operator+ instead of returning a new object",
          "❌ Forgetting 'const' after the function signature → can't use it on const objects",
          "❌ Returning 'void' from operator+ → can't chain a + b + c"
        ],

        memoryAid: `🎯 OPERATOR RETURN-TYPE CHEAT SHEET:
   operator+, -, *, /     →  return T BY VALUE (new object)
   operator+=, -=, etc.   →  return T& (the modified *this)
   operator==, !=, <, >   →  return bool
   operator<<, >>         →  return ostream& / istream& (chaining)

🎯 THE CONST RULE:
   Binary arithmetic ops should be 'const member functions'
   so they don't accidentally modify the left operand.`,

        exercises: [
          {
            type: "trace",
            title: "Predict the Output: Money + Money",
            learningGoal: "Trace operator+ that returns a NEW object correctly",

            description: `This Money class overloads operator+ correctly:
returns a new Money by value, leaves both operands unchanged.

Predict every line of output, including what 'a' and 'b'
look like AFTER the addition.`,

            scaffold: [
              "Money(5) constructs a Money with value=5",
              "operator+ returns a NEW Money with summed value",
              "a and b are unchanged after a + b"
            ],

            starter: `#include <iostream>
using namespace std;

class Money {
    int cents;
public:
    Money(int c) : cents(c) {}

    Money operator+(const Money& other) const {
        return Money(cents + other.cents);
    }

    void print() const { cout << cents << endl; }
};

int main() {
    Money a(100);
    Money b(50);
    Money c = a + b;

    cout << "a: "; a.print();
    cout << "b: "; b.print();
    cout << "c: "; c.print();
    return 0;
}

// Predict 3 lines of output:
//
//
//
`,

            solution: `// a + b creates a NEW Money with value 150.
// That new Money is copied into c.
// a and b are NEVER modified (operator+ is const).
//
// OUTPUT:
//   a: 100
//   b: 50
//   c: 150`,

            selfExplain: [
              "What if we wrote 'Money& operator+(...)' instead? (Returns a dangling reference to a temporary — undefined behavior.)",
              "What if operator+ did 'cents += other.cents; return *this;'? (a would change to 150!)",
              "Why is the parameter 'const Money& other' rather than 'Money other'? (Avoids unnecessary copy.)"
            ],

            expected: "a: 100\nb: 50\nc: 150\n"
          }
        ]
      },

      {
        id: "trace-rule-of-three",
        name: "Trap 5. Shallow Copy → Double Delete",
        difficulty: "advanced",

        concept: `THE TRAP:
A class manages heap memory but forgets the Rule of Three.
The compiler-generated copy constructor does a SHALLOW copy
(both objects share the same pointer). When both objects
die, both destructors run delete[] on the same memory.

The first delete frees the memory. The second delete on
the same pointer is undefined behavior — usually a crash.

   class Buffer {
     int* data;
     int  n;
   public:
     Buffer(int sz) : n(sz) { data = new int[n]; }
     ~Buffer()              { delete[] data; }
     // ⚠️ NO copy constructor!
     // ⚠️ NO copy assignment operator!
   };

   void crash() {
     Buffer a(5);
     Buffer b = a;     // ← compiler-generated SHALLOW COPY
                        //    a.data and b.data point to the SAME memory
   }                   // ← scope ends. b dtor runs (frees memory).
                       //    Then a dtor runs (frees SAME memory). 💥

THE FIX (Rule of Three):
   Define a copy constructor that allocates new memory and
   copies the contents element-by-element. Same for operator=.

PREDICTING THE OUTPUT:
   Without Rule of Three: the program may crash, may corrupt
   memory, or "appear to work" briefly. The PDF expects you
   to IDENTIFY THE BUG, not predict exact behavior.`,

        realWorldAnalogy: `🔑 TWO PEOPLE, ONE HOUSE KEY:
The shallow copy is like making a duplicate KEY but having
both people share the SAME HOUSE. When the first person
moves out and "sells the house" (delete), the second person
later tries to enter their now-demolished house.

Deep copy = each person gets their OWN identical house.
Now everyone can move out independently without affecting
the other's home.`,

        commonMistakes: [
          "❌ Believing the program is correct because it 'compiles fine' (memory bugs don't show at compile time)",
          "❌ Thinking the destructor alone is enough (it's actually what TRIGGERS the double-delete)",
          "❌ Returning a Buffer BY VALUE from a function — that triggers a copy",
          "⚠️ Tracing this in your head and assuming 'no crash' if you don't see one in your trace"
        ],

        memoryAid: `🎯 THE RULE OF THREE TRIGGER:
   Class has a destructor that does real work?
       → It also needs copy ctor + copy assign.
   Class uses 'new' anywhere?
       → Same.

🎯 THE DOUBLE-DELETE FINGERPRINT:
   Two objects + one heap allocation + only-default copy ops
   = double-delete waiting to happen.`,

        exercises: [
          {
            type: "identify",
            title: "Spot the Bug: Why Does This Crash?",
            learningGoal: "Identify the missing Rule-of-Three implementation",

            description: `The program below compiles fine but crashes (or has
undefined behavior) when main() returns. Identify EXACTLY
what's wrong, and write the missing pieces.

Hint: count the 'new' calls and the 'delete' calls. Now
count how many destructors run.`,

            scaffold: [
              "One 'new int[5]' is called (in Buffer's constructor)",
              "Buffer b = a triggers compiler-generated copy ctor (SHALLOW)",
              "At end of main, BOTH a and b destructors run",
              "Both delete[] the SAME pointer → double-free"
            ],

            starter: `#include <iostream>
using namespace std;

class Buffer {
    int* data;
    int  n;
public:
    Buffer(int sz) : n(sz) {
        data = new int[n];
        for (int i = 0; i < n; i++) data[i] = i;
        cout << "ctor n=" << n << endl;
    }
    ~Buffer() {
        cout << "dtor freeing " << n << " ints" << endl;
        delete[] data;
    }
    void show() const { cout << "data[0]=" << data[0] << endl; }
};

int main() {
    Buffer a(5);
    Buffer b = a;       // <-- BUG LIVES HERE
    a.show();
    b.show();
    return 0;
}

// 1) What is the bug? (one sentence)
//
//
// 2) Why doesn't it crash at compile time?
//
//
// 3) Write the missing copy constructor below:
//
// Buffer(const Buffer& other) {
//     // YOUR CODE
// }
`,

            solution: `// 1) BUG: Buffer manages heap memory but doesn't define a
//    copy constructor (Rule of Three). 'Buffer b = a;' uses
//    the compiler-generated shallow copy, so a.data and b.data
//    point to the SAME heap array. At end of main, both
//    destructors run delete[] on that same pointer → double-free.
//
// 2) The compiler doesn't track heap ownership. Shallow copy
//    is a perfectly valid C++ operation; the bug is only in
//    SEMANTICS, not syntax. So it compiles fine.
//
// 3) Missing copy constructor (deep copy):
//
//    Buffer(const Buffer& other) : n(other.n) {
//        data = new int[n];
//        for (int i = 0; i < n; i++) data[i] = other.data[i];
//        cout << "copy ctor n=" << n << endl;
//    }
//
// (For full Rule of Three, also add operator=.)`,

            selfExplain: [
              "What does 'Buffer b = a;' actually call — copy ctor or operator=?",
              "What does 'Buffer b; b = a;' call instead?",
              "If we changed 'data = new int[n]' to a 'std::vector<int>' member, would we still need Rule of Three? Why not?"
            ],

            expected: "Identify the bug; provide the missing copy constructor."
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  🎯 SECTION 9 — CODING PRACTICE PROBLEMS  (PDF §9)
  //
  //  The PDF lists 5 coding problems you should be able to solve from
  //  scratch. Each one becomes its own concept here, with a focused
  //  build exercise that asks you to write the entire program.
  //
  //  Drill these until you can type each one with your eyes half-closed.
  //  Then the 20-minute exam coding section becomes a non-event.
  //
  //  THE 5 PDF PROBLEMS:
  //    1. class Student → name, id → display() method
  //    2. Class with constructor + destructor
  //    3. Overload the + operator
  //    4. Base + derived classes → demonstrate polymorphism
  //    5. Read from a file and display the data
  // ═══════════════════════════════════════════════════════════════════
  codingPractice: {
    id: "codingPractice",
    name: "Coding Practice Problems (PDF Section 9)",
    icon: "🎯",
    color: "#16a34a",
    subtitle: "The 5 PDF problems — write each one from scratch",
    concepts: [
      {
        id: "practice-1-student-class",
        name: "Problem 1. Student class with display()",
        difficulty: "beginner",

        concept: `WHAT THE PDF SAYS:
   "Create class Student
    Attributes: name, id
    Method: display"

WHAT YOU'RE BEING TESTED ON:
   • Class declaration syntax (class X { ... };)
   • Public vs private members (data private, methods public)
   • Constructor (parameterized — accepts name and id)
   • A member function that reads members and prints

THE TEMPLATE — memorize this skeleton:

   class Student {
   private:
       string name;
       int    id;
   public:
       Student(string n, int i) : name(n), id(i) {}
       void display() const {
           cout << "Name: " << name << ", ID: " << id << endl;
       }
   };

WHY THIS IS EXAM #1:
   It's the simplest possible class. If you can't type it
   from memory in 90 seconds, you can't reliably do any of
   the harder problems. Drill this one first.`,

        realWorldAnalogy: `📛 ID BADGE:
A Student object IS a digital ID badge. The data (name, id)
is what's printed on the badge. The display() method is the
act of holding it up so someone can read it.

You don't let outsiders scribble on the badge directly
(that's why data is private). You only let them call
display() to see what's there.`,

        commonMistakes: [
          "❌ Forgetting the semicolon after the closing brace of the class",
          "❌ Making the data members public — they should be private",
          "❌ Forgetting #include <string> when using std::string",
          "❌ Forgetting 'using namespace std;' or std:: prefixes",
          "⚠️ Writing display() without 'const' — works, but not exam-clean"
        ],

        memoryAid: `🎯 THE 6-LINE STUDENT TEMPLATE:
   class Student {
       string name;     int id;                  ← private data
   public:
       Student(string n, int i) : name(n), id(i) {}   ← ctor
       void display() const { cout << name << " " << id; }
   };

🎯 USAGE PATTERN:
   Student s("Alice", 12345);
   s.display();`,

        exercises: [
          {
            type: "build",
            title: "Write Problem 1 from Scratch",
            learningGoal: "Build a complete Student class + driver in main()",

            description: `Write a COMPLETE program (with includes, main, and the
class) that:

1. Defines class Student with private name (string) and id (int).
2. Provides a constructor taking (name, id).
3. Provides a display() method that prints both fields.
4. In main(), creates two Student objects and calls display()
   on each.

Expected output (yours can vary names/ids):
   Name: Alice, ID: 12345
   Name: Bob, ID: 67890`,

            scaffold: [
              "Includes: <iostream> and <string>",
              "Class with private name + id, public ctor + display()",
              "Use member init list: Student(string n, int i) : name(n), id(i) {}",
              "In main, construct two Students and call display() on each"
            ],

            starter: `#include <iostream>
#include <string>
using namespace std;

// TODO: Write class Student here
//   private: name (string), id (int)
//   public:  constructor(name, id), display()


int main() {
    // TODO: Create two Student objects and display each

    return 0;
}
`,

            solution: `#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    string name;
    int    id;
public:
    Student(string n, int i) : name(n), id(i) {}

    void display() const {
        cout << "Name: " << name << ", ID: " << id << endl;
    }
};

int main() {
    Student s1("Alice", 12345);
    Student s2("Bob",   67890);

    s1.display();
    s2.display();

    return 0;
}`,

            selfExplain: [
              "Why is name PRIVATE? What goes wrong if it's public?",
              "What does the ': name(n), id(i)' syntax do? Why use it instead of assignment in the body?",
              "Why is display() marked 'const'?"
            ],

            expected: "Name: Alice, ID: 12345\nName: Bob, ID: 67890\n"
          }
        ]
      },

      {
        id: "practice-2-ctor-dtor",
        name: "Problem 2. Class with constructor + destructor",
        difficulty: "beginner",

        concept: `WHAT THE PDF SAYS:
   "Create class with: → Constructor → Destructor"

WHAT YOU'RE BEING TESTED ON:
   • Defining BOTH a constructor and a destructor
   • Demonstrating that they run AUTOMATICALLY
   • Showing the lifecycle visually with cout

THE TEMPLATE:

   class Resource {
       string name;
   public:
       Resource(string n) : name(n) {
           cout << "Creating " << name << endl;
       }
       ~Resource() {
           cout << "Destroying " << name << endl;
       }
   };

   int main() {
       Resource r("widget");
       return 0;
   }    // ← r dies here; destructor fires

OUTPUT:
   Creating widget
   Destroying widget

WHY THIS IS EXAM #2:
   The PDF wants you to PROVE that ctors/dtors run by themselves.
   The cout statements are how you demonstrate it.

EXAM PRO TIP:
   Create your object inside an INNER scope { ... } to make
   the destructor fire BEFORE main() ends. Add a cout after
   the inner scope to prove the order:

   {
       Resource r("widget");
   }    // dtor fires HERE
   cout << "after inner scope" << endl;`,

        realWorldAnalogy: `🚪 HOTEL CHECK-IN / CHECK-OUT:
The constructor is the front desk handing you a room key
the moment you arrive. The destructor is the desk taking
the key back the moment you leave — automatically, even
if you don't think about it.

The cout statements are your way of seeing the receipt
that proves both events happened.`,

        commonMistakes: [
          "❌ Naming the destructor 'Resource()' instead of '~Resource()' — that's a default ctor, not a dtor",
          "❌ Trying to call the destructor manually (e.g. r.~Resource() — not how it works)",
          "❌ Forgetting that the destructor takes NO parameters and has NO return type",
          "⚠️ Putting the object on the heap with 'new' but never 'delete'-ing it → destructor NEVER runs"
        ],

        memoryAid: `🎯 THE LIFECYCLE TEMPLATE:
   class X {
   public:
       X()  { cout << "born";  }       ← ctor: no return, no '~'
       ~X() { cout << "die";   }       ← dtor: no return, has '~', no params
   };

🎯 PROVING THEY'RE AUTOMATIC:
   Use cout in BOTH. Run the program. The output proves
   the compiler is calling them on your behalf.`,

        exercises: [
          {
            type: "build",
            title: "Write Problem 2 from Scratch",
            learningGoal: "Build a Resource class with both ctor and dtor that prove automatic execution",

            description: `Write a COMPLETE program that:

1. Defines class Resource with a string name member.
2. Constructor: takes a name; prints "Creating <name>".
3. Destructor: prints "Destroying <name>".
4. In main(), create a Resource inside an INNER { } scope,
   then print "after inner scope" AFTER that scope ends.

This proves the destructor runs at scope end, not at the
end of main().

Expected output:
   Creating widget
   Destroying widget
   after inner scope`,

            scaffold: [
              "Includes: <iostream> and <string>",
              "Class with one string member, ctor + dtor",
              "ctor uses init list: Resource(string n) : name(n) { cout << ... }",
              "dtor name is ~Resource() — no params, no return type",
              "In main, use { Resource r(...); } to limit r's scope"
            ],

            starter: `#include <iostream>
#include <string>
using namespace std;

// TODO: class Resource
//   member: string name
//   ctor: prints "Creating <name>"
//   dtor: prints "Destroying <name>"


int main() {
    {
        // TODO: create a Resource named "widget" here
    }
    cout << "after inner scope" << endl;
    return 0;
}
`,

            solution: `#include <iostream>
#include <string>
using namespace std;

class Resource {
    string name;
public:
    Resource(string n) : name(n) {
        cout << "Creating " << name << endl;
    }
    ~Resource() {
        cout << "Destroying " << name << endl;
    }
};

int main() {
    {
        Resource r("widget");
    }    // r goes out of scope here → destructor fires
    cout << "after inner scope" << endl;
    return 0;
}`,

            selfExplain: [
              "Why does putting Resource r(...) inside { } make the destructor run BEFORE 'after inner scope' prints?",
              "What if you wrote 'Resource* r = new Resource(\"widget\");' and forgot 'delete r;'? When does the destructor run?",
              "Could you have an empty constructor body and still have it 'do work' via member initializers?"
            ],

            expected: "Creating widget\nDestroying widget\nafter inner scope\n"
          }
        ]
      },

      {
        id: "practice-3-overload-plus",
        name: "Problem 3. Overload the + operator",
        difficulty: "intermediate",

        concept: `WHAT THE PDF SAYS:
   "Overload + operator"

WHAT YOU'RE BEING TESTED ON:
   • Writing a member function named operator+
   • Returning a NEW object by value (not modifying *this)
   • Marking the parameter 'const T&' and the function 'const'
   • Calling it naturally as a + b

THE TEMPLATE:

   class Integer {
       int value;
   public:
       Integer(int v) : value(v) {}

       Integer operator+(const Integer& other) const {
           return Integer(value + other.value);
       }

       void print() const { cout << value << endl; }
   };

USAGE:
   Integer a(3), b(4);
   Integer c = a + b;       // a.operator+(b)
   c.print();               // 7

WHY THIS IS EXAM #3:
   The whole point of operator overloading is making your
   class FEEL like a built-in type. The PDF wants you to
   show: a + b works, returns a new object, leaves operands
   alone.

EXAM CHECKLIST:
   ✓ Function name is exactly 'operator+'
   ✓ Returns by VALUE (Integer, not Integer&)
   ✓ Parameter is 'const Integer&' (no copy, can't modify)
   ✓ Function is 'const' (won't change *this)
   ✓ Inside: construct and return a NEW object`,

        realWorldAnalogy: `🧮 CALCULATOR + KEY:
When you press '+' on a calculator with two numbers loaded,
it doesn't EAT the original numbers. It computes the sum
and shows you a fresh result. The originals are still in
memory if you want to use them again.

Your operator+ should behave the same way: take two
operands as input, produce a new result, leave the inputs
untouched.`,

        commonMistakes: [
          "❌ Returning by reference (Integer&) — the new object is a temporary; reference is dangling",
          "❌ Modifying *this inside operator+ (then a + b changes a — wrong)",
          "❌ Forgetting 'const' on the function or parameter",
          "❌ Forgetting that 'a + b' is shorthand for 'a.operator+(b)' — the LEFT operand is the implicit this",
          "⚠️ Returning 'void' → 'Integer c = a + b' won't compile (nothing to assign)"
        ],

        memoryAid: `🎯 THE 4-PART OPERATOR+ SIGNATURE:
   ┌── return type: T (BY VALUE)
   │  ┌── name: operator+
   │  │             ┌── parameter: const T& other
   │  │             │              ┌── const-correct
   T operator+(const T& other) const

🎯 INSIDE THE FUNCTION:
   return T(this->value + other.value);   ← NEW object`,

        exercises: [
          {
            type: "build",
            title: "Write Problem 3 from Scratch",
            learningGoal: "Build a class that supports a + b and prints the result",

            description: `Write a COMPLETE program that:

1. Defines class Integer holding a single int value.
2. Has a constructor Integer(int v).
3. Overloads operator+ as a const member function. It
   takes 'const Integer& other' and returns a new Integer
   whose value is the sum.
4. Has a print() method.
5. In main(): create Integer a(3) and Integer b(4).
   Compute Integer c = a + b. Print all three.

Expected output:
   3
   4
   7`,

            scaffold: [
              "Class with one int member 'value' and a ctor",
              "operator+ signature: Integer operator+(const Integer& other) const",
              "Inside operator+: return Integer(value + other.value);",
              "In main, prove a and b are unchanged by printing them after the addition"
            ],

            starter: `#include <iostream>
using namespace std;

// TODO: class Integer
//   member: int value
//   ctor:   Integer(int v)
//   method: print()
//   operator+: const member function returning a new Integer


int main() {
    Integer a(3);
    Integer b(4);

    Integer c = a + b;

    a.print();
    b.print();
    c.print();
    return 0;
}
`,

            solution: `#include <iostream>
using namespace std;

class Integer {
    int value;
public:
    Integer(int v) : value(v) {}

    Integer operator+(const Integer& other) const {
        return Integer(value + other.value);
    }

    void print() const { cout << value << endl; }
};

int main() {
    Integer a(3);
    Integer b(4);

    Integer c = a + b;

    a.print();    // 3
    b.print();    // 4
    c.print();    // 7
    return 0;
}`,

            selfExplain: [
              "Why does 'a + b' call 'a.operator+(b)' and not 'b.operator+(a)'?",
              "What goes wrong if you remove the 'const' after the function signature?",
              "How would you also support 'a + 5' (Integer + int)? What signature would you add?"
            ],

            expected: "3\n4\n7\n"
          }
        ]
      },

      {
        id: "practice-4-polymorphism-demo",
        name: "Problem 4. Base + derived classes (polymorphism)",
        difficulty: "intermediate",

        concept: `WHAT THE PDF SAYS:
   "Create base class + derived classes
    → Demonstrate polymorphism"

WHAT YOU'RE BEING TESTED ON:
   • Inheritance syntax: class Derived : public Base
   • The 'virtual' keyword on the base class function
   • The 'override' keyword on derived class functions
   • Calling through a Base* pointer to trigger runtime dispatch

THE TEMPLATE:

   class Animal {
   public:
       virtual void speak() const { cout << "(silence)" << endl; }
       virtual ~Animal() {}                       // virtual dtor
   };

   class Dog : public Animal {
   public:
       void speak() const override { cout << "Woof" << endl; }
   };

   class Cat : public Animal {
   public:
       void speak() const override { cout << "Meow" << endl; }
   };

   int main() {
       Animal* zoo[] = { new Dog(), new Cat() };
       for (Animal* a : zoo) a->speak();        // Woof, then Meow
       for (Animal* a : zoo) delete a;          // dtors fire
       return 0;
   }

WHY THIS IS EXAM #4:
   Without 'virtual', every a->speak() would print "(silence)".
   The PDF wants you to PROVE that virtual + base pointer
   produces different behavior per object type.

EXAM CHECKLIST:
   ✓ 'virtual' on the base class function
   ✓ 'override' on derived class versions
   ✓ Call through Base* (or Base&), not Base value
   ✓ Virtual destructor on the base class`,

        realWorldAnalogy: `🎵 BAND ON STAGE:
The base class Animal is the GENRE label on the marquee.
Each derived class (Dog, Cat) is an actual band that fits
that genre.

Without 'virtual', the announcer reads the marquee — every
band sounds identical because the announcer ignores who's
actually on stage.

With 'virtual', the announcer LOOKS at who walked onto the
stage and lets them play their own music. Same marquee
("Animal"), totally different sounds (Woof, Meow).`,

        commonMistakes: [
          "❌ Forgetting 'virtual' → every speak() prints the base version",
          "❌ Calling speak() on an Animal VALUE (not a pointer) → slicing → base version always",
          "❌ Forgetting the virtual destructor → derived destructors don't run when deleting via Base*",
          "❌ Using 'override' without 'virtual' in base → compile error",
          "⚠️ Forgetting to delete heap-allocated Animals → memory leak"
        ],

        memoryAid: `🎯 THE POLYMORPHISM TRIPOD:
   1. Base class declares: virtual void f();
   2. Derived class declares: void f() override;
   3. Caller uses: Base* p = new Derived(); p->f();

   Drop ANY of the three legs and polymorphism collapses.

🎯 ALWAYS-VIRTUAL CHECKLIST:
   ✓ The function being polymorphic
   ✓ The destructor (if you'll ever delete via Base*)`,

        exercises: [
          {
            type: "build",
            title: "Write Problem 4 from Scratch",
            learningGoal: "Build a 3-class polymorphism demo with proof that virtual dispatch works",

            description: `Write a COMPLETE program that:

1. Defines a base class Animal with a virtual speak() method
   and a virtual destructor.
2. Defines derived classes Dog and Cat. Each overrides
   speak() to print its own sound.
3. In main(), creates an Animal* array containing one Dog
   and one Cat (use new). Loops through the array and calls
   speak() on each. Then deletes both.

Expected output:
   Woof
   Meow`,

            scaffold: [
              "class Animal { public: virtual void speak() const; virtual ~Animal(); };",
              "class Dog : public Animal { void speak() const override; };",
              "Same pattern for Cat with a different sound",
              "Animal* zoo[] = { new Dog(), new Cat() };",
              "for-each loop calling a->speak(); then delete each"
            ],

            starter: `#include <iostream>
using namespace std;

// TODO: class Animal with virtual speak() and virtual destructor


// TODO: class Dog : public Animal — overrides speak() with "Woof"


// TODO: class Cat : public Animal — overrides speak() with "Meow"


int main() {
    Animal* zoo[] = { /* TODO: new Dog(), new Cat() */ };

    // TODO: call speak() on each through the base pointer

    // TODO: delete each pointer

    return 0;
}
`,

            solution: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void speak() const { cout << "(silence)" << endl; }
    virtual ~Animal() {}
};

class Dog : public Animal {
public:
    void speak() const override { cout << "Woof" << endl; }
};

class Cat : public Animal {
public:
    void speak() const override { cout << "Meow" << endl; }
};

int main() {
    Animal* zoo[] = { new Dog(), new Cat() };

    for (Animal* a : zoo) {
        a->speak();
    }

    for (Animal* a : zoo) {
        delete a;
    }

    return 0;
}`,

            selfExplain: [
              "What happens if you remove 'virtual' from speak()? (Both lines print '(silence)'.)",
              "What happens if you remove 'virtual' from the destructor? (Derived destructor never runs — leak/UB.)",
              "Why use Animal*[] instead of Animal[]? (To avoid object slicing.)"
            ],

            expected: "Woof\nMeow\n"
          }
        ]
      },

      {
        id: "practice-5-file-read",
        name: "Problem 5. Read from a file and display the data",
        difficulty: "intermediate",

        concept: `WHAT THE PDF SAYS:
   "Read from file and display data"

WHAT YOU'RE BEING TESTED ON:
   • Including <fstream>
   • Opening a file with ifstream
   • Checking if (!file) before reading
   • The 'while (file >> data)' read loop
   • Closing the file (or letting RAII close it for you)

THE TEMPLATE:

   #include <iostream>
   #include <fstream>
   #include <string>
   using namespace std;

   int main() {
       ifstream file("data.txt");
       if (!file) {
           cout << "Could not open file" << endl;
           return 1;
       }

       string word;
       while (file >> word) {
           cout << word << endl;
       }

       file.close();      // optional — destructor closes too
       return 0;
   }

GIVEN data.txt CONTAINING:
   apple banana cherry

OUTPUT:
   apple
   banana
   cherry

WHY THIS IS EXAM #5:
   Files are how programs persist data. The PDF wants the
   minimum-viable read loop AND the safety check (if !file).

EXAM CHECKLIST:
   ✓ #include <fstream>
   ✓ ifstream NAME("path");
   ✓ if (!NAME) { handle the error }
   ✓ while (NAME >> variable) { process }
   ✓ (Optional but good) NAME.close();`,

        realWorldAnalogy: `📂 OPENING A FILING CABINET:
   ifstream file(...)  = walking up to the cabinet and pulling
                          the drawer open
   if (!file)          = checking the cabinet isn't locked
   while (file >> x)   = pulling out one folder at a time
                          until the drawer is empty
   file.close()        = sliding the drawer shut on your way out

The 'while' loop is the key trick: the stream returns false
the moment it can't extract any more data, so the loop ends
exactly when the file ends.`,

        commonMistakes: [
          "❌ Forgetting #include <fstream>",
          "❌ Skipping the if (!file) check → silent failure if the file is missing",
          "❌ Using eof() in the loop condition (broken: triggers an extra iteration)",
          "❌ Forgetting that 'file >> word' reads a single whitespace-separated TOKEN, not a whole line",
          "⚠️ Hard-coding an absolute path — use a relative path so the program is portable"
        ],

        memoryAid: `🎯 THE 5-LINE FILE READ TEMPLATE:
   ifstream f("data.txt");           ← open
   if (!f) { /* error */ return 1; }  ← check
   string word;
   while (f >> word) cout << word;   ← read loop
   f.close();                         ← close (optional)

🎯 RAII NOTE:
   ifstream's destructor closes the file when it goes out
   of scope — so if you forget .close(), it still gets closed
   at end of scope. But include .close() for exam clarity.`,

        exercises: [
          {
            type: "build",
            title: "Write Problem 5 from Scratch",
            learningGoal: "Build the canonical read-file-and-print-tokens program",

            description: `Write a COMPLETE program that:

1. Includes <iostream>, <fstream>, and <string>.
2. Opens "data.txt" for reading with ifstream.
3. Checks if the open succeeded; if not, prints
   "Could not open file" and exits with code 1.
4. Reads one whitespace-separated token at a time using
   the 'while (file >> token)' pattern.
5. Prints each token on its own line.
6. Closes the file before returning.

Assume data.txt contains:
   apple banana cherry

Expected output:
   apple
   banana
   cherry`,

            scaffold: [
              "ifstream file(\"data.txt\");",
              "if (!file) { error message; return 1; }",
              "Loop: while (file >> word) cout << word << endl;",
              "file.close();"
            ],

            starter: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    // TODO: open "data.txt" with ifstream

    // TODO: if open failed, print error and return 1

    // TODO: read token by token with 'while (file >> word)' and print each

    // TODO: close the file

    return 0;
}
`,

            solution: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ifstream file("data.txt");
    if (!file) {
        cout << "Could not open file" << endl;
        return 1;
    }

    string word;
    while (file >> word) {
        cout << word << endl;
    }

    file.close();
    return 0;
}`,

            selfExplain: [
              "Why does 'while (file >> word)' work as a loop condition? What does it actually evaluate to?",
              "What's the difference between 'file >> word' and 'getline(file, line)'?",
              "If you forget 'file.close()', does anything break? When? (Hint: think about RAII.)"
            ],

            expected: "apple\nbanana\ncherry\n  (when data.txt contains: apple banana cherry)"
          }
        ]
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════
  //  ⏱️ SECTION 10 — IN-CLASS CODING PREPARATION (20 min)  (PDF §10)
  //
  //  The PDF says you should be ready to write a complete program
  //  from scratch in 20 minutes, using:
  //    • A class
  //    • Functions
  //    • Basic logic
  //
  //  The 5 PDF practice problems live in Section 9 above (one per
  //  concept). This section is the META-SKILL: how to manage time,
  //  pick which problem to attempt, and produce clean, compiling
  //  code under exam pressure.
  //
  //  Likely Exam Coding Tasks (per the PDF):
  //    • Class + constructor + method
  //    • Simple inheritance
  //    • Operator overloading
  //    • File I/O
  // ═══════════════════════════════════════════════════════════════════
  codingDrills: {
    id: "codingDrills",
    name: "In-Class Coding Prep (PDF Section 10 — 20 minutes)",
    icon: "⏱️",
    color: "#16a34a",
    subtitle: "The 4 likely coding tasks from the review — under pressure",
    concepts: [
      {
        id: "drill-strategy",
        name: "How to Crush the 20-Minute Coding Section",
        difficulty: "beginner",

        concept: `THE PROFESSOR'S WORDS (review handout):
   "In-Class Coding (20 minutes)
    Write a complete program
    Focus: class + logic + correctness"

   "Likely Coding Tasks:
    • Class + constructor + method
    • Simple inheritance
    • Operator overloading
    • File I/O"

You will get ONE of those four. This topic drills all four
under exam time so any of them feels routine.

═══════════════════════════════════════════════════════════
THE 5-MINUTE / 12-MINUTE / 3-MINUTE BUDGET
═══════════════════════════════════════════════════════════

   📋 First 5 min:  Plan & write the SKELETON
        - #include lines and using namespace std;
        - class declaration with private/public sections
        - main() with the structure (declare, call, return 0)
        - DO NOT fill bodies yet

   ⌨️  Middle 12 min: Fill the bodies
        - constructor first (always trivial: this->x = x;)
        - methods next (one at a time)
        - main() last (just create object + call methods)

   🔍 Last 3 min:  Trace your own code
        - pretend you're the CPU, walk every line
        - verify outputs match what the question asked for
        - check semicolons, braces, semicolon AFTER class }

═══════════════════════════════════════════════════════════
THE TEMPLATES YOU SHOULD HAVE MEMORIZED
═══════════════════════════════════════════════════════════

If you can type these from memory, you save 5+ minutes.

🔷 TEMPLATE A — Class with constructor & method:

   #include <iostream>
   #include <string>
   using namespace std;

   class ClassName {
   private:
       string name;
       int    value;
   public:
       ClassName(string n, int v) { name = n; value = v; }
       void display() { cout << name << " " << value << endl; }
   };

   int main() {
       ClassName obj("Alice", 42);
       obj.display();
       return 0;
   }

🔷 TEMPLATE B — Simple inheritance:

   class Base {
   public:
       Base()          { cout << "Base built\\n"; }
       void hello()    { cout << "Hi from Base\\n"; }
   };

   class Derived : public Base {
   public:
       Derived()       { cout << "Derived built\\n"; }
   };

   int main() {
       Derived d;       // prints "Base built" then "Derived built"
       d.hello();       // inherited from Base
       return 0;
   }

🔷 TEMPLATE C — Operator overloading (binary +):

   class Number {
   private:
       int v;
   public:
       Number(int x = 0) { v = x; }
       Number operator+(const Number& other) const {
           return Number(v + other.v);
       }
       void show() const { cout << v << endl; }
   };

   int main() {
       Number a(3), b(4);
       Number c = a + b;
       c.show();        // 7
       return 0;
   }

🔷 TEMPLATE D — File I/O (write then read):

   #include <fstream>

   int main() {
       ofstream out("data.txt");
       if (!out) return 1;
       out << "Hello " << 42;
       out.close();

       ifstream in("data.txt");
       if (!in)  return 1;
       string s; int n;
       in >> s >> n;
       cout << s << " " << n << endl;
       in.close();
       return 0;
   }

═══════════════════════════════════════════════════════════
THE 4 ANTI-PROCRASTINATION RULES
═══════════════════════════════════════════════════════════

1. Don't try to be clever. Use the template you memorized.
2. If you blank, write the SHELL first — pretend nothing else
   matters until #include + main() exist on paper.
3. If a method is hard, leave its body empty for now and
   write the rest. Come back at the end.
4. Forgot a syntax rule? Write SOMETHING reasonable and move
   on — partial credit > frozen and zero credit.`,

        realWorldAnalogy: `🍳 COOKING ON A 20-MIN TIMER:
A pro cook doesn't INVENT a recipe under pressure. They
execute one they've practiced 50 times.

The 4 templates above are your 4 recipes. Memorize them
so completely that even nervous, sleep-deprived, exam-day
you can write them on autopilot. Then the 20 minutes are
just for adapting the recipe to the specific question.

If you walk into the exam UN-memorized, you're inventing
under pressure. That's how people freeze.`,

        commonMistakes: [
          "❌ Spending 8 minutes 'planning' before writing any code → never finish",
          "❌ Forgetting the semicolon after the closing } of a class — compile error",
          "❌ Missing #include <string> when using string",
          "❌ Forgetting 'using namespace std;' → cout, cin, string all break",
          "❌ Writing main() FIRST and class LAST — fill class first, main last",
          "⚠️ Trying to remember exact syntax instead of just writing the template you drilled"
        ],

        memoryAid: `🎯 THE 20-MIN ATTACK PLAN:

   T-20:00  Read question. Pick which of the 4 templates fits.
   T-19:30  Write headers + main() shell. (literally <30s)
   T-18:30  Type the matching template from memory.
   T-15:00  Adapt the template to the specific question.
   T-05:00  Trace your code line by line.
   T-02:00  Final glance: semicolons, braces, return 0.
   T-00:00  Stop. Submit. Even imperfect > nothing.

🎯 IF YOU FORGET HOW TO START:
   Write these 4 lines no matter what:
       #include <iostream>
       #include <string>
       using namespace std;
       int main() { return 0; }
   You now have a 30%-correct program. Build from there.`,

        exercises: [
          {
            type: "build",
            title: "DRILL #1 — Student Class (Practice Problem 1 from the PDF)",
            learningGoal: "Class + constructor + method (timed: 5 min target)",

            description: `EXAM-EXACT WORDING from the review:
   "Create class Student
    Attributes: name, id
    Method: display"

⏱️  TIME GOAL: under 5 minutes. Set a timer.

REQUIRED:
- class Student with private name (string) and id (int)
- constructor that takes name and id
- display() method that prints them in this format:
     ID 101 — Avijit
- main() that creates ONE student and calls display()

This is the MOST LIKELY exam task. If you can't do it in
5 minutes from a blank screen, drill until you can.`,

            scaffold: [
              "Template A from the strategy concept above",
              "private members get the data, public methods give access",
              "constructor: ClassName(params) { this->x = x; }",
              "Don't forget the SEMICOLON after the closing } of the class!"
            ],

            starter: `#include <iostream>
#include <string>
using namespace std;

// TODO: class Student with name, id, constructor, display()


int main() {
    // TODO: create a Student("Avijit", 101) and call display()
    return 0;
}`,

            solution: `#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    string name;
    int    id;
public:
    Student(string n, int i) {
        name = n;
        id   = i;
    }
    void display() {
        cout << "ID " << id << " — " << name << endl;
    }
};

int main() {
    Student s("Avijit", 101);
    s.display();
    return 0;
}`,

            selfExplain: [
              "Could you have written this in 5 minutes? Time yourself with a fresh blank screen.",
              "Why does the constructor have NO return type — not even void?",
              "What's the exact rule for semicolons after class declarations?"
            ],

            expected: "ID 101 — Avijit\n"
          },

          {
            type: "build",
            title: "DRILL #2 — Constructor + Destructor (Practice Problem 2)",
            learningGoal: "Class with explicit constructor AND destructor (timed: 5 min)",

            description: `EXAM-EXACT WORDING from the review:
   "Create class with:
    Constructor
    Destructor"

⏱️  TIME GOAL: under 5 minutes.

REQUIRED:
- A class called Resource with a string name
- Constructor that prints "Resource <name> built"
- Destructor that prints "Resource <name> destroyed"
- main() that creates a Resource (it should print built);
  when main ends, the destructor prints destroyed.

This drills the AUTOMATIC nature of constructors/destructors —
you don't CALL them, they fire on creation/scope-exit.`,

            scaffold: [
              "Constructor name = class name, no return type",
              "Destructor name = ~ClassName, no return type, no parameters",
              "Both run AUTOMATICALLY — you never call them by name",
              "When main() ends, local objects go out of scope → destructor fires"
            ],

            starter: `#include <iostream>
#include <string>
using namespace std;

// TODO: class Resource with name, constructor, destructor


int main() {
    Resource r("Alpha");
    // automatic destruction happens when main ends
    return 0;
}`,

            solution: `#include <iostream>
#include <string>
using namespace std;

class Resource {
private:
    string name;
public:
    Resource(string n) {
        name = n;
        cout << "Resource " << name << " built" << endl;
    }
    ~Resource() {
        cout << "Resource " << name << " destroyed" << endl;
    }
};

int main() {
    Resource r("Alpha");
    return 0;
}`,

            selfExplain: [
              "Why don't we explicitly CALL the destructor anywhere?",
              "If we made TWO Resources r1 and r2, in what ORDER would they be destroyed?",
              "What's the syntax difference between a constructor and a destructor name?"
            ],

            expected: "Resource Alpha built\nResource Alpha destroyed\n"
          },

          {
            type: "build",
            title: "DRILL #3 — Operator Overloading (Practice Problem 3)",
            learningGoal: "Overload + for a class (timed: 7 min)",

            description: `EXAM-EXACT WORDING from the review:
   "Overload + operator"

⏱️  TIME GOAL: under 7 minutes.

REQUIRED:
- A class Integer with private value (int)
- Constructor taking an int (so Integer i(5); works)
- Overloaded operator+ that adds two Integer objects and
  RETURNS A NEW Integer (don't modify either operand)
- A display method (or print value some way)
- main() that does:
     Integer a(3), b(4);
     Integer c = a + b;
     // print c → should be 7

This is straight from the review handout's example:
   Integer operator+(const Integer& other) {
       return Integer(value + other.value);
   }`,

            scaffold: [
              "Template C from the strategy concept",
              "operator+ takes a const reference (don't copy unnecessarily)",
              "RETURN a new Integer — don't change *this or other (PDF mistake list!)",
              "Mark the function const — the PDF specifically calls out 'forgetting const'"
            ],

            starter: `#include <iostream>
using namespace std;

// TODO: class Integer with value, constructor, operator+, display


int main() {
    Integer a(3), b(4);
    Integer c = a + b;
    c.display();      // expect: 7
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Integer {
private:
    int value;
public:
    Integer(int v = 0) { value = v; }

    Integer operator+(const Integer& other) const {
        return Integer(value + other.value);
    }

    void display() const {
        cout << value << endl;
    }
};

int main() {
    Integer a(3), b(4);
    Integer c = a + b;
    c.display();
    return 0;
}`,

            selfExplain: [
              "Why does operator+ RETURN a new Integer instead of modifying this?",
              "Why is the parameter 'const Integer& other' (not just 'Integer other')?",
              "Why is the function itself marked const at the end?",
              "The PDF lists 'Forgetting const' as a common mistake — what would break without it?"
            ],

            expected: "7\n"
          },

          {
            type: "build",
            title: "DRILL #4 — Polymorphism with Inheritance (Practice Problem 4)",
            learningGoal: "Base + derived classes + virtual function (timed: 8 min)",

            description: `EXAM-EXACT WORDING from the review:
   "Create base class + derived classes
    Demonstrate polymorphism"

⏱️  TIME GOAL: under 8 minutes.

REQUIRED:
- A base class Animal with a VIRTUAL speak() method that
  prints "Some animal sound"
- TWO derived classes Dog and Cat that OVERRIDE speak() to
  print "Woof" and "Meow"
- main() that:
     Animal* a = new Dog();
     Animal* b = new Cat();
     a->speak();   // expect: Woof
     b->speak();   // expect: Meow
     delete a;  delete b;

This combines INHERITANCE (Lesson 10) and POLYMORPHISM (Lesson 11)
exactly as the review handout's Lesson 11 example shows.`,

            scaffold: [
              "Template B + virtual keyword on speak()",
              "class Dog : public Animal { ... } — colon syntax for inheritance",
              "Use 'override' on the derived speak() — catches typos at compile time",
              "Call through Animal* — that's where the polymorphism magic happens",
              "Always delete what you new — pair them up"
            ],

            starter: `#include <iostream>
using namespace std;

// TODO: class Animal with virtual speak()


// TODO: class Dog : public Animal that overrides speak()


// TODO: class Cat : public Animal that overrides speak()


int main() {
    Animal* a = new Dog();
    Animal* b = new Cat();
    a->speak();
    b->speak();
    delete a;
    delete b;
    return 0;
}`,

            solution: `#include <iostream>
using namespace std;

class Animal {
public:
    virtual void speak() {
        cout << "Some animal sound" << endl;
    }
    virtual ~Animal() {}    // virtual destructor — best practice
};

class Dog : public Animal {
public:
    void speak() override {
        cout << "Woof" << endl;
    }
};

class Cat : public Animal {
public:
    void speak() override {
        cout << "Meow" << endl;
    }
};

int main() {
    Animal* a = new Dog();
    Animal* b = new Cat();
    a->speak();   // Woof — picked at runtime!
    b->speak();   // Meow
    delete a;
    delete b;
    return 0;
}`,

            selfExplain: [
              "If you removed 'virtual' from Animal::speak, what would a->speak() print?",
              "Why do we use Animal* instead of Animal a = Dog();?  (Hint: slicing)",
              "What does 'override' do? Is the program legal without it?",
              "Why is the virtual destructor on Animal a best practice when using Base*?"
            ],

            expected: "Woof\nMeow\n"
          },

          {
            type: "build",
            title: "DRILL #5 — File I/O End-to-End (Practice Problem 5)",
            learningGoal: "Write data to a file then read it back (timed: 7 min)",

            description: `EXAM-EXACT WORDING from the review:
   "Read from file and display data"

⏱️  TIME GOAL: under 7 minutes.

REQUIRED — write a single program that does BOTH halves:
1. Open output.txt with ofstream and write three names:
     Alice
     Bob
     Charlie
   (one per line). Check the file opened. Close it.
2. Open output.txt with ifstream. Check it opened.
3. Use while (file >> name) to read each name and print it
   prefixed with "Name: ".

Expected output:
   Name: Alice
   Name: Bob
   Name: Charlie

This is THE exam-favorite file question, dead-on from the PDF.`,

            scaffold: [
              "Template D from the strategy concept",
              "Need both <iostream> AND <fstream>",
              "out << name1 << endl << name2 << endl << name3 << endl;",
              "while (in >> name) { ... } — the IDIOM the PDF emphasizes",
              "Always check (!file) and remember .close()"
            ],

            starter: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    // STEP 1: WRITE three names to output.txt



    // STEP 2-3: READ them back and print each with "Name: " prefix



    return 0;
}`,

            solution: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    // WRITE
    ofstream out("output.txt");
    if (!out) {
        cout << "Open failed (write)";
        return 1;
    }
    out << "Alice"   << endl
        << "Bob"     << endl
        << "Charlie" << endl;
    out.close();

    // READ
    ifstream in("output.txt");
    if (!in) {
        cout << "Open failed (read)";
        return 1;
    }
    string name;
    while (in >> name) {
        cout << "Name: " << name << endl;
    }
    in.close();

    return 0;
}`,

            selfExplain: [
              "What does while (in >> name) actually return when the file ends?",
              "Why two if (!file) checks — one for write, one for read?",
              "If the file already had content from a previous run, would step 1 append or overwrite?",
              "Could you do step 1 with cout instead? What's the actual difference?"
            ],

            expected: "Name: Alice\nName: Bob\nName: Charlie\n"
          }
        ]
      }
    ]
  }
};

// ╔═════════════════════════════════════════════════════════════════╗
// ║                                                                 ║
// ║   PART B — CODE-CHECKING HELPERS                                ║
// ║   Used to grade the in-app coding exercises.                    ║
// ║                                                                 ║
// ║   Strips comments/strings first, then runs structural concept   ║
// ║   checks. Required concepts for each exercise are inferred      ║
// ║   from its title, goal, and description. Pure-comment           ║
// ║   "solutions" and surface keyword matches are rejected;         ║
// ║   variation in variable names is fine.                          ║
// ║                                                                 ║
// ╚═════════════════════════════════════════════════════════════════╝

// Remove // line comments, /* block */ comments, and string/char literals
// so TODO comments and example strings can't satisfy keyword checks.
const stripCommentsAndStrings = (src) => {
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i], d = src[i+1];
    // line comment
    if (c === '/' && d === '/') {
      while (i < n && src[i] !== '\n') i++;
      continue;
    }
    // block comment
    if (c === '/' && d === '*') {
      i += 2;
      while (i < n && !(src[i] === '*' && src[i+1] === '/')) i++;
      i += 2;
      continue;
    }
    // double-quoted string
    if (c === '"') {
      out += '""';
      i++;
      while (i < n && src[i] !== '"') {
        if (src[i] === '\\') i++;
        i++;
      }
      i++;
      continue;
    }
    // single-quoted char
    if (c === "'") {
      out += "''";
      i++;
      while (i < n && src[i] !== "'") {
        if (src[i] === '\\') i++;
        i++;
      }
      i++;
      continue;
    }
    out += c;
    i++;
  }
  return out;
};

// Decide which structural concepts an exercise REQUIRES.
// Each rule has a regex (run on stripped code) and a hint shown if missing.
const requiredConceptsFor = (exercise) => {
  const t = (exercise.title || '').toLowerCase();
  const g = (exercise.learningGoal || '').toLowerCase();
  const d = (exercise.description || '').toLowerCase();
  const all = t + ' ' + g + ' ' + d;
  const rules = [];

  // Always-on baseline checks
  rules.push({
    name: 'main function',
    test: /\bint\s+main\s*\([^)]*\)\s*\{/,
    hint: '💡 Need an `int main() { ... }` to run anything.'
  });
  rules.push({
    name: '#include',
    test: /#\s*include\s*<[^>]+>/,
    hint: '💡 At least one `#include <...>` is required.'
  });

  // Class-related
  if (all.includes('class') || all.includes('constructor') ||
      all.includes('destructor') || all.includes('method') ||
      all.includes('object') || all.includes('member')) {
    rules.push({
      name: 'class with body',
      test: /\bclass\s+\w+\s*\{[\s\S]*?\}\s*;/,
      hint: '💡 Define a class with a body and the closing `};` (semicolon!): `class Name { ... };`'
    });
    rules.push({
      name: 'access specifier',
      test: /\b(private|public|protected)\s*:/,
      hint: '💡 Use `private:` and/or `public:` access specifiers inside the class.'
    });
  }

  // Constructor
  if (all.includes('constructor')) {
    rules.push({
      name: 'constructor',
      test: (code) => {
        const m = code.match(/\bclass\s+(\w+)\b/);
        if (!m) return false;
        const name = m[1];
        // Constructor: ClassName(...) { ... }  WITHOUT a return type before it
        const re = new RegExp('(?:^|[\\s;{])' + name + '\\s*\\([^)]*\\)\\s*(?::[^{]+)?\\{');
        return re.test(code);
      },
      hint: '💡 Constructor must have the EXACT same name as the class and no return type.'
    });
  }

  // Destructor
  if (all.includes('destructor') || all.includes('~') || all.includes('rule of three')) {
    rules.push({
      name: 'destructor',
      test: /~\s*\w+\s*\(\s*\)\s*\{/,
      hint: '💡 Destructor must look like `~ClassName() { ... }` — no return type, no parameters.'
    });
  }

  // Inheritance
  if (all.includes('inherit') || all.includes('derived') || all.includes('base class') ||
      all.includes('polymorphism') || all.includes('virtual')) {
    rules.push({
      name: 'inheritance syntax',
      test: /\bclass\s+\w+\s*:\s*(public|protected|private)\s+\w+/,
      hint: '💡 Use `class Derived : public Base { ... };` (the colon and access specifier).'
    });
  }

  // Polymorphism / virtual
  if (all.includes('polymorphism') || all.includes('virtual') || all.includes('override')) {
    rules.push({
      name: 'virtual function',
      test: /\bvirtual\s+\w[\w\s\*&]*\(/,
      hint: '💡 Mark the base method `virtual` so derived classes can override it.'
    });
    rules.push({
      name: 'base pointer',
      test: /\b\w+\s*\*\s*\w+\s*=\s*new\s+\w+\s*\(/,
      hint: '💡 Use a base pointer: `Animal* a = new Dog();` — that\'s where polymorphism kicks in.'
    });
  }

  // Operator overloading
  if (all.includes('operator') || all.includes('overload')) {
    rules.push({
      name: 'operator overload',
      test: /\boperator\s*[+\-*\/=<>!]+\s*\([^)]*\)/,
      hint: '💡 Define `operator+` (or whichever) like a member function.'
    });
    if (all.includes('const') || all.includes('forgetting const')) {
      rules.push({
        name: 'const correctness',
        test: /\bconst\s+\w+\s*&|\)\s*const\s*\{/,
        hint: '⚠️ The PDF flags this: pass operands as `const T&` and consider marking the method `const` — don\'t mutate operands.'
      });
    }
  }

  // Stream operators (overloading << / >> for a class — Lesson 9 only)
  // Trigger only when the exercise is genuinely about overloading them.
  if (all.includes('stream operator') ||
      (all.includes('overload') && (all.includes('<<') || all.includes('>>')))) {
    rules.push({
      name: 'stream operator overload',
      test: /\boperator\s*(<<|>>)\s*\(/,
      hint: '💡 Stream operators look like `operator<<(ostream& out, const T& obj)`.'
    });
  }

  // String streams
  if (all.includes('string stream') || all.includes('istringstream') ||
      all.includes('ostringstream') || all.includes('sstream')) {
    rules.push({
      name: '<sstream> header',
      test: /#\s*include\s*<\s*sstream\s*>/,
      hint: '💡 You need `#include <sstream>` for istringstream/ostringstream.'
    });
    if (all.includes('build') || all.includes('ostringstream')) {
      rules.push({
        name: 'ostringstream usage',
        test: /\bostringstream\s+\w+\s*;[\s\S]*?\w+\s*<<|\bostringstream\s+\w+\s*;[\s\S]*?\.str\s*\(/,
        hint: '💡 Use `ostringstream oss;` then `oss << ...;` and `oss.str()`.'
      });
    }
    if (all.includes('parse') || all.includes('istringstream') || all.includes('extract')) {
      rules.push({
        name: 'istringstream usage',
        test: /\bistringstream\s+\w+\s*\([^)]+\)[\s\S]*?>>/,
        hint: '💡 Use `istringstream iss(someString);` then `iss >> var;`.'
      });
    }
  }

  // File I/O
  if (all.includes('file') || all.includes('ofstream') || all.includes('ifstream')) {
    rules.push({
      name: '<fstream> header',
      test: /#\s*include\s*<\s*fstream\s*>/,
      hint: '💡 Need `#include <fstream>` for file I/O.'
    });
    if (all.includes('write')) {
      rules.push({
        name: 'ofstream usage',
        test: /\bofstream\s+\w+\s*\(\s*""\s*\)/,
        hint: '💡 Open for writing with `ofstream out("filename.txt");`.'
      });
    }
    if (all.includes('read')) {
      rules.push({
        name: 'ifstream usage',
        test: /\bifstream\s+\w+\s*\(\s*""\s*\)/,
        hint: '💡 Open for reading with `ifstream in("filename.txt");`.'
      });
      rules.push({
        name: 'while-read idiom',
        test: /\bwhile\s*\(\s*\w+\s*>>\s*\w+\s*\)/,
        hint: '💡 The PDF favorite: `while (file >> data) { ... }` — reads until end of file.'
      });
    }
    rules.push({
      name: 'file open check',
      test: /\bif\s*\(\s*!\s*\w+\s*\)|\b\w+\.is_open\s*\(/,
      hint: '⚠️ The PDF says: always check `if (!file)` before using the stream.'
    });
  }

  // Dynamic memory
  if (all.includes('dynamic memory') || all.includes('rule of three') ||
      all.includes('deep copy') || all.includes('new ')) {
    rules.push({
      name: 'new keyword',
      test: /\bnew\s+\w+/,
      hint: '💡 Allocate on the heap with `new`.'
    });
    rules.push({
      name: 'delete keyword',
      test: /\bdelete\s+\w+|\bdelete\s*\[\s*\]/,
      hint: '⚠️ Pair every `new` with `delete` (or `delete[]` for arrays).'
    });
  }

  // this pointer
  if (all.includes('this pointer') || all.includes("'this'") || all.includes('arrow')) {
    rules.push({
      name: 'this/arrow usage',
      test: /\bthis\s*->|\b\w+\s*->/,
      hint: '💡 Demonstrate arrow access: `this->member` or `ptr->method()`.'
    });
  }

  // Static member
  if (all.includes('static member') || all.includes('static data')) {
    rules.push({
      name: 'static keyword',
      test: /\bstatic\s+\w/,
      hint: '💡 Use `static` on a member to share it across all instances.'
    });
    rules.push({
      name: 'static definition outside class',
      test: /\b\w+\s+\w+\s*::\s*\w+\s*=/,
      hint: '⚠️ Static data members must be DEFINED outside the class: `int ClassName::name = 0;`'
    });
  }

  // Validation / error handling
  if (all.includes('validation') || all.includes('validate') || all.includes('error')) {
    rules.push({
      name: 'validation logic',
      test: /\b(getline|fail|good|clear|ignore)\b/,
      hint: '💡 Use `getline` + stream state checks (`fail()`, `good()`) for validation.'
    });
  }

  // cout output (most exercises print something)
  if (all.includes('print') || all.includes('display') || all.includes('output') ||
      all.includes('cout')) {
    rules.push({
      name: 'cout output',
      test: /\bcout\s*<</,
      hint: '💡 Use `cout << ...` to print output.'
    });
  }

  return rules;
};

const checkCodeConcepts = (userCode, exercise) => {
  const feedback = { passed: false, suggestions: [] };

  if (!userCode || !userCode.trim()) {
    feedback.suggestions.push("✋ Write some code first!");
    return feedback;
  }

  // Strip comments and string literals — so TODO comments can't satisfy checks.
  const stripped = stripCommentsAndStrings(userCode);

  // Reject if, after stripping, there's no real code (only comments + scaffolding)
  // Heuristic: must have at least 30 non-whitespace characters of actual code.
  const codeChars = stripped.replace(/\s/g, '').length;
  if (codeChars < 30) {
    feedback.suggestions.push("✋ Looks like the file is mostly comments. Replace the TODOs with real code.");
    return feedback;
  }

  // Did the user just leave the // TODO scaffolding?
  if (/\/\/\s*TODO/i.test(userCode) && stripped.replace(/\s/g, '').length < 80) {
    feedback.suggestions.push("✋ TODOs aren't code — replace them with the actual implementation.");
    return feedback;
  }

  const rules = requiredConceptsFor(exercise);
  const missing = [];
  const passedRules = [];

  for (const rule of rules) {
    const ok = typeof rule.test === 'function'
      ? rule.test(stripped)
      : rule.test.test(stripped);
    if (ok) passedRules.push(rule.name);
    else missing.push(rule);
  }

  // STRICT pass: must satisfy ALL required concepts.
  if (missing.length === 0) {
    feedback.passed = true;
    feedback.suggestions.push(`✅ All ${passedRules.length} required concepts present: ${passedRules.join(', ')}.`);
    feedback.suggestions.push("ℹ️ Note: this is a STRUCTURAL check, not a real compiler. Verify your output by tracing the code yourself.");
  } else {
    feedback.passed = false;
    feedback.suggestions.push(`❌ Missing ${missing.length} required concept${missing.length > 1 ? 's' : ''}:`);
    missing.forEach(m => feedback.suggestions.push(m.hint));
    if (passedRules.length > 0) {
      feedback.suggestions.push(`✓ You DID get: ${passedRules.join(', ')}.`);
    }
  }

  return feedback;
};


// Get priority/complex topics for exam cram
const getPriorityTopics = () => {
  const priorities = [];

  // ════════════════════════════════════════════════════════════
  // FINAL EXAM PRIORITY ORDER (Lessons 6-11)
  // Heaviest weight at the top — these are the exam staples.
  // ════════════════════════════════════════════════════════════

  // Prerequisites — read this FIRST if you're new
  priorities.push({
    topic: TOPICS.learningScience,
    conceptId: 'study-techniques',
    reason: '🧠 START HERE: Use these techniques or you\'ll waste your study time!'
  });

  priorities.push({
    topic: TOPICS.prerequisites,
    conceptId: 'prereq-survival-kit',
    reason: '🧱 FOUNDATION CHECK: Lessons 1-5 in passing — required for everything else'
  });

  priorities.push({
    topic: TOPICS.prerequisites,
    conceptId: 'prereq-debugging-mindset',
    reason: '🎯 EXAM SKILL #1: Trace tables — reading code without a compiler'
  });

  // ⏱️ THE 20-MINUTE CODING SECTION — drill these until automatic
  priorities.push({
    topic: TOPICS.codingDrills,
    conceptId: 'drill-strategy',
    reason: '⏱️ EXAM-DAY ATTACK PLAN: 5 templates + timing budget for the 20-min coding task'
  });

  // 🎯 PDF §9 — the 5 build-from-scratch problems (do these first if cramming)
  priorities.push({
    topic: TOPICS.codingPractice,
    conceptId: 'practice-1-student-class',
    reason: '🎯 PDF PROBLEM #1: Student class — the simplest possible class. Drill until 90s.'
  });
  priorities.push({
    topic: TOPICS.codingPractice,
    conceptId: 'practice-4-polymorphism-demo',
    reason: '🎯 PDF PROBLEM #4: Polymorphism demo — the highest-value coding problem on the exam'
  });

  // 🔬 PDF §8 — code tracing traps that show up in MCQ output-prediction questions
  priorities.push({
    topic: TOPICS.codeTracing,
    conceptId: 'trace-virtual-dispatch',
    reason: '🔬 PDF §8 TRAP #1: virtual vs non-virtual dispatch — the #1 output-prediction trap'
  });
  priorities.push({
    topic: TOPICS.codeTracing,
    conceptId: 'trace-ctor-order',
    reason: '🔬 PDF §8 TRAP #2: ctor/dtor order with inheritance (LIFO destruction)'
  });

  // ❓ PDF §7 — the 8 short-answer questions (MCQ paraphrases these)
  priorities.push({
    topic: TOPICS.conceptQuestions,
    conceptId: 'cq5-compile-vs-runtime',
    reason: '❓ PDF Q5: compile-time vs runtime polymorphism — the most-likely MCQ of the eight'
  });
  priorities.push({
    topic: TOPICS.conceptQuestions,
    conceptId: 'cq8-rule-of-three',
    reason: '❓ PDF Q8: Rule of Three — highest-difficulty concept question'
  });

  // String Streams - validation pattern (Lesson 6)
  priorities.push({
    topic: TOPICS.stringStreams,
    conceptId: 'sstream-validation',
    reason: '⭐ NEW LESSON 6: getline + istringstream is the safe input pattern!'
  });
  
  // String Streams - basics (merged i/o concept)
  priorities.push({
    topic: TOPICS.stringStreams,
    conceptId: 'sstream-basics',
    reason: '🧠 LESSON 6 CORE: istringstream parses, ostringstream builds — both in one'
  });
  
  // Files - file-open modes (Lesson 7)
  priorities.push({
    topic: TOPICS.files,
    conceptId: 'file-open-modes',
    reason: '⭐ LESSON 7 EXAM TRAP: ios::out TRUNCATES — know app vs ate vs out!'
  });
  
  // Files - merged read+write concept (Lesson 7)
  priorities.push({
    topic: TOPICS.files,
    conceptId: 'file-basics',
    reason: '⭐ LESSON 7 IDIOM: while (in >> data) + the if (!file) check — the PDF-favorite'
  });
  
  // Advanced Classes - Rule of Three (Lesson 8)
  priorities.push({
    topic: TOPICS.advancedClasses,
    conceptId: 'rule-of-three',
    reason: '🔥 LESSON 8 KILLER: shallow copy = double-free crash. Know all 3!'
  });
  
  // Advanced Classes - Static Members (Lesson 8)
  priorities.push({
    topic: TOPICS.advancedClasses,
    conceptId: 'static-members',
    reason: '🧠 LESSON 8 GOTCHA: static must be DEFINED outside the class!'
  });
  
  // Operator Overloading - stream operators (Lesson 9)
  priorities.push({
    topic: TOPICS.operatorOverloading,
    conceptId: 'stream-operators',
    reason: '⭐ LESSON 9 STAPLE: << and >> MUST be non-member friends, return ref!'
  });
  
  // Operator Overloading - unary pre vs post (Lesson 9)
  priorities.push({
    topic: TOPICS.operatorOverloading,
    conceptId: 'unary-operators',
    reason: '🧠 LESSON 9 TRICKY: postfix ++ takes a dummy int, returns OLD by value'
  });

  // Inheritance - access specifiers (Lesson 10)
  priorities.push({
    topic: TOPICS.inheritance,
    conceptId: 'inheritance-access-specifiers',
    reason: '⭐ LESSON 10 EXAM FAVORITE: who can see what — public vs protected vs private inheritance'
  });

  // Inheritance - constructors order (Lesson 10)
  priorities.push({
    topic: TOPICS.inheritance,
    conceptId: 'inheritance-constructors',
    reason: '🧠 LESSON 10 STAPLE: ctor order = Base→Derived; dtor order = Derived→Base; pass to Base in init list'
  });

  // Polymorphism - virtual functions
  priorities.push({
    topic: TOPICS.polymorphism,
    conceptId: 'virtual-functions',
    reason: '⭐ POLYMORPHISM CORE: virtual in BASE + override in DERIVED + Base* call site = dynamic dispatch'
  });

  // Polymorphism - runtime / slicing
  priorities.push({
    topic: TOPICS.polymorphism,
    conceptId: 'runtime-polymorphism',
    reason: '⚠️ POLYMORPHISM TRAP: by-value = SLICING; always use Base* or Base& — and virtual destructors!'
  });

  return priorities;
};

// ╔═════════════════════════════════════════════════════════════════╗
// ║                                                                 ║
// ║   PART C — REACT COMPONENT                                      ║
// ║   The single-file study guide UI.                               ║
// ║                                                                 ║
// ║   Six rendering modes (search for `if (mode === "..."` to jump):║
// ║     • menu             — landing screen / mode picker           ║
// ║     • topic-select     — pick a section (1–6 etc.)              ║
// ║     • concept-select   — pick a concept inside that section     ║
// ║     • learn            — concept page + exercises               ║
// ║     • exam-cram        — priority topics, in order              ║
// ║     • cheat-sheet      — every memory aid in one view           ║
// ║                                                                 ║
// ╚═════════════════════════════════════════════════════════════════╝

export default function CompleteStudyGuide() {
  const [mode, setMode] = useState("menu");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [selectedExercise, setSelectedExercise] = useState(0);
  const [userCode, setUserCode] = useState("");
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [masteredTopics, setMasteredTopics] = useState(new Set());
  const [feedback, setFeedback] = useState(null);

  const S = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    card: {
      maxWidth: mode === 'menu' ? '1200px' : '1000px',
      margin: '0 auto',
      background: '#fff',
      borderRadius: '16px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      overflow: 'hidden'
    },
    header: (bg) => ({
      background: bg || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#fff',
      padding: '32px'
    }),
    btn: (bg, color) => ({
      background: bg,
      color: color,
      border: 'none',
      padding: '12px 24px',
      borderRadius: '8px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      marginRight: '8px',
      marginBottom: '8px'
    }),
    code: {
      background: '#1e293b',
      color: '#e2e8f0',
      padding: '20px',
      borderRadius: '8px',
      fontSize: '14px',
      fontFamily: 'Consolas, Monaco, monospace',
      lineHeight: '1.6',
      whiteSpace: 'pre',
      overflowX: 'auto'
    },
    textarea: {
      width: '100%',
      minHeight: '300px',
      padding: '16px',
      fontFamily: 'Consolas, Monaco, monospace',
      fontSize: '14px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      resize: 'vertical'
    },
    box: (bg, border) => ({
      background: bg,
      border: `2px solid ${border}`,
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '16px'
    })
  };

  // ─────────────────────────────────────────────────────────────────
  //  MODE: menu — landing screen with all study-mode buttons
  // ─────────────────────────────────────────────────────────────────
  if (mode === "menu") {
    return (
      <div style={S.container}>
        <div style={S.card}>
          <div style={S.header()}>
            <h1 style={{ margin: '0 0 8px', fontSize: '32px' }}>
              🎓 CSCI 272 — Final Exam Study Guide
            </h1>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '16px' }}>
              Lessons 6–11 • Every Final-Review Topic • Built for Beginners
            </p>
            <p style={{ margin: '8px 0 0', opacity: 0.85, fontSize: '13px', fontStyle: 'italic' }}>
              📖 Active Recall · 🔁 Spaced Repetition · 🎲 Interleaving · 🎯 Testing Effect
            </p>
          </div>

          <div style={{ padding: '32px' }}>
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>
                📚 Choose Your Study Mode
              </h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
                <button
                  style={{
                    ...S.btn('rgba(59, 130, 246, 0.1)', '#1e40af'),
                    padding: '24px',
                    textAlign: 'left',
                    height: 'auto',
                    marginRight: 0
                  }}
                  onClick={() => setMode("topic-select")}
                >
                  <div style={{ fontSize: '24px', marginBottom: '8px' }}>📖</div>
                  <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>
                    Learn by Topic
                  </div>
                  <div style={{ fontSize: '13px', opacity: 0.7, fontWeight: '400' }}>
                    Choose specific topics to practice
                  </div>
                </button>

                <button
                  style={{
                    ...S.btn('rgba(16, 185, 129, 0.1)', '#047857'),
                    padding: '24px',
                    textAlign: 'left',
                    height: 'auto',
                    marginRight: 0
                  }}
                  onClick={() => {
                    setSelectedTopic(Object.keys(TOPICS)[0]);
                    setSelectedConcept(0);
                    setSelectedExercise(0);
                    setMode("learn");
                  }}
                >
                  <div style={{ fontSize: '24px', marginBottom: '8px' }}>🚀</div>
                  <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>
                    Practice Everything
                  </div>
                  <div style={{ fontSize: '13px', opacity: 0.7, fontWeight: '400' }}>
                    Go through all exercises in order
                  </div>
                </button>

                <button
                  style={{
                    ...S.btn('rgba(239, 68, 68, 0.1)', '#b91c1c'),
                    padding: '24px',
                    textAlign: 'left',
                    height: 'auto',
                    marginRight: 0
                  }}
                  onClick={() => setMode("exam-cram")}
                >
                  <div style={{ fontSize: '24px', marginBottom: '8px' }}>🔥</div>
                  <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>
                    Exam Cram Mode
                  </div>
                  <div style={{ fontSize: '13px', opacity: 0.7, fontWeight: '400' }}>
                    Focus on most-tested complex topics
                  </div>
                </button>

                <button
                  style={{
                    ...S.btn('rgba(245, 158, 11, 0.1)', '#b45309'),
                    padding: '24px',
                    textAlign: 'left',
                    height: 'auto',
                    marginRight: 0
                  }}
                  onClick={() => setMode("cheat-sheet")}
                >
                  <div style={{ fontSize: '24px', marginBottom: '8px' }}>📋</div>
                  <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>
                    Quick Cheat Sheet
                  </div>
                  <div style={{ fontSize: '13px', opacity: 0.7, fontWeight: '400' }}>
                    All memory aids & common mistakes
                  </div>
                </button>
              </div>
            </div>

            <div style={S.box('rgba(220, 38, 38, 0.08)', 'rgba(220, 38, 38, 0.3)')}>
              <h3 style={{ margin: '0 0 12px', fontSize: '16px', color: '#dc2626' }}>
                🎯 Final Exam Coverage (Per Prof. Roy's Review)
              </h3>
              <div style={{ fontSize: '14px', lineHeight: '1.8' }}>
                <strong>🧠 Read First:</strong> How To Study (Learning Science)
                <br />
                <strong>🧱 Refresher:</strong> Lessons 1–5 — passing mention only
                <br />
                <strong style={{ color: '#dc2626' }}>━━━ MAIN EXAM CONTENT ━━━</strong>
                <br />
                <strong>Lesson 6:</strong> String Streams (istringstream + ostringstream, validation)
                <br />
                <strong>Lesson 7:</strong> File I/O (ofstream, ifstream, while-read idiom, open modes)
                <br />
                <strong>Lesson 8:</strong> Advanced Classes (constructor/destructor, this, dot vs arrow, Rule of 3, static)
                <br />
                <strong>Lesson 9:</strong> Operator Overloading (unary, binary, &lt;&lt; / &gt;&gt;)
                <br />
                <strong>Lesson 10:</strong> Inheritance (base/derived, access specifiers, constructor order)
                <br />
                <strong>Lesson 11:</strong> Polymorphism (virtual, override, runtime vs compile-time)
                <br />
                <strong style={{ color: '#16a34a' }}>━━━ EXAM-DAY DRILLS ━━━</strong>
                <br />
                <strong>⏱️ 20-Min Coding Drills:</strong> 5 timed exam-format problems
              </div>
              <div style={{ marginTop: '12px', fontSize: '12px', fontStyle: 'italic', color: '#7f1d1d' }}>
                Exam format: MCQ/MSQ • Code Analysis (no compiler) • 20-min in-class coding
              </div>
            </div>

            {masteredTopics.size > 0 && (
              <div style={S.box('rgba(16, 185, 129, 0.1)', 'rgba(16, 185, 129, 0.3)')}>
                <h3 style={{ margin: '0 0 12px', fontSize: '16px', color: '#047857' }}>
                  📊 Your Progress
                </h3>
                <div style={{ fontSize: '24px', fontWeight: '700', color: '#047857', marginBottom: '12px' }}>
                  {masteredTopics.size} concepts mastered
                </div>
                
                <div style={{ fontSize: '13px', lineHeight: '1.8', marginBottom: '16px' }}>
                  {Object.values(TOPICS).map(topic => {
                    const completed = topic.concepts.filter(c => masteredTopics.has(c.id)).length;
                    const total = topic.concepts.length;
                    const percent = Math.round((completed / total) * 100);
                    
                    if (completed === 0) return null;
                    
                    return (
                      <div key={topic.id} style={{ marginBottom: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span>{topic.icon} {topic.name}</span>
                          <span style={{ fontWeight: '600' }}>
                            {completed === total && <span style={{ color: '#10b981', marginRight: '4px' }}>✓</span>}
                            {completed}/{total}
                          </span>
                        </div>
                        <div style={{
                          width: '100%',
                          height: '4px',
                          background: '#e5e7eb',
                          borderRadius: '2px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${percent}%`,
                            height: '100%',
                            background: completed === total ? '#10b981' : topic.color,
                            transition: 'width 0.3s ease'
                          }} />
                        </div>
                      </div>
                    );
                  }).filter(Boolean)}
                </div>
                
                <button
                  style={{...S.btn('#6b7280', '#fff'), marginRight: 0, fontSize: '13px', padding: '8px 16px'}}
                  onClick={() => {
                    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
                      setMasteredTopics(new Set());
                    }
                  }}
                >
                  🔄 Reset Progress
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────
  //  MODE: topic-select — pick a PDF section / lesson
  // ─────────────────────────────────────────────────────────────────
  if (mode === "topic-select") {
    return (
      <div style={S.container}>
        <div style={S.card}>
          <div style={S.header()}>
            <h1 style={{ margin: '0 0 8px', fontSize: '28px' }}>
              Choose a Topic
            </h1>
            <button
              style={{ ...S.btn('rgba(255,255,255,0.2)', '#fff'), padding: '8px 16px' }}
              onClick={() => setMode("menu")}
            >
              ← Back to Menu
            </button>
          </div>

          <div style={{ padding: '32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {Object.values(TOPICS).map(topic => {
                // Calculate progress for this topic
                const totalConcepts = topic.concepts.length;
                const completedConcepts = topic.concepts.filter(c => masteredTopics.has(c.id)).length;
                const progress = Math.round((completedConcepts / totalConcepts) * 100);
                const isComplete = completedConcepts === totalConcepts;
                
                return (
                  <button
                    key={topic.id}
                    style={{
                      ...S.btn('white', '#333'),
                      textAlign: 'left',
                      padding: '24px',
                      border: `3px solid ${topic.color}`,
                      height: 'auto',
                      marginRight: 0,
                      display: 'block',
                      position: 'relative'
                    }}
                    onClick={() => {
                      setSelectedTopic(topic.id);
                      setMode("concept-select");
                    }}
                  >
                    {isComplete && (
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        background: '#10b981',
                        color: 'white',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '18px',
                        fontWeight: 'bold'
                      }}>
                        ✓
                      </div>
                    )}
                    
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>{topic.icon}</div>
                    <div style={{ fontSize: '20px', fontWeight: '700', marginBottom: '4px', color: topic.color }}>
                      {topic.name}
                    </div>
                    <div style={{ fontSize: '14px', opacity: 0.7 }}>
                      {topic.subtitle}
                    </div>
                    
                    <div style={{ marginTop: '12px', fontSize: '12px' }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '6px'
                      }}>
                        <span style={{ color: topic.color, fontWeight: '600' }}>
                          {completedConcepts} / {totalConcepts} concepts
                        </span>
                        <span style={{ color: topic.color, fontWeight: '600' }}>
                          {progress}%
                        </span>
                      </div>
                      <div style={{
                        width: '100%',
                        height: '6px',
                        background: '#e5e7eb',
                        borderRadius: '3px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${progress}%`,
                          height: '100%',
                          background: topic.color,
                          transition: 'width 0.3s ease'
                        }} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────
  //  MODE: concept-select — pick a concept inside the chosen section
  // ─────────────────────────────────────────────────────────────────
  if (mode === "concept-select" && selectedTopic) {
    const topic = TOPICS[selectedTopic];
    const totalConcepts = topic.concepts.length;
    const completedConcepts = topic.concepts.filter(c => masteredTopics.has(c.id)).length;
    
    return (
      <div style={S.container}>
        <div style={S.card}>
          <div style={S.header(topic.color)}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>{topic.icon}</div>
            <h1 style={{ margin: '0 0 8px', fontSize: '28px' }}>
              {topic.name}
            </h1>
            <p style={{ margin: 0, opacity: 0.9 }}>{topic.subtitle}</p>
            
            <div style={{ marginTop: '16px', fontSize: '14px', opacity: 0.9 }}>
              Progress: {completedConcepts} / {totalConcepts} concepts completed
            </div>
            
            <button
              style={{ ...S.btn('rgba(255,255,255,0.2)', '#fff'), padding: '8px 16px', marginTop: '16px' }}
              onClick={() => setMode("topic-select")}
            >
              ← Back to Topics
            </button>
          </div>

          <div style={{ padding: '32px' }}>
            {topic.concepts.map((concept, idx) => {
              const isCompleted = masteredTopics.has(concept.id);
              
              return (
                <button
                  key={concept.id}
                  style={{
                    ...S.btn('white', '#333'),
                    width: '100%',
                    textAlign: 'left',
                    padding: '20px',
                    border: isCompleted ? `3px solid #10b981` : '2px solid #e2e8f0',
                    background: isCompleted ? 'rgba(16, 185, 129, 0.05)' : 'white',
                    marginBottom: '16px',
                    marginRight: 0,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    position: 'relative'
                  }}
                  onClick={() => {
                    setSelectedConcept(idx);
                    setSelectedExercise(0);
                    setMode("learn");
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                      {isCompleted && (
                        <span style={{
                          background: '#10b981',
                          color: 'white',
                          borderRadius: '50%',
                          width: '24px',
                          height: '24px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '14px',
                          fontWeight: 'bold',
                          marginRight: '8px'
                        }}>
                          ✓
                        </span>
                      )}
                      <div style={{ fontSize: '16px', fontWeight: '700' }}>
                        {concept.name}
                      </div>
                    </div>
                    <div style={{ fontSize: '13px', opacity: 0.6, marginLeft: isCompleted ? '32px' : '0' }}>
                      {concept.difficulty} • {concept.exercises.length} exercises
                      {isCompleted && <span style={{ color: '#10b981', fontWeight: '600', marginLeft: '8px' }}>• Completed!</span>}
                    </div>
                  </div>
                  <div style={{ fontSize: '24px' }}>→</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────
  //  MODE: learn — concept page (explanation + exercises + checker)
  //  This is the heart of the app; it's also the longest block.
  // ─────────────────────────────────────────────────────────────────
  if (mode === "learn" && selectedTopic && selectedConcept !== null) {
    const topic = TOPICS[selectedTopic];
    const concept = topic.concepts[selectedConcept];
    const exercise = concept.exercises[selectedExercise];

    return (
      <div style={S.container}>
        <div style={S.card}>
          <div style={S.header(topic.color)}>
            <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '8px' }}>
              {topic.icon} {topic.name} › {concept.name}
              {masteredTopics.has(concept.id) && (
                <span style={{
                  marginLeft: '8px',
                  background: '#10b981',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  ✓ COMPLETED
                </span>
              )}
            </div>
            <h2 style={{ margin: '0 0 8px', fontSize: '24px' }}>
              {exercise.title}
            </h2>
            
            {/* Exercise progress dots */}
            <div style={{ display: 'flex', gap: '6px', marginTop: '12px', marginBottom: '8px' }}>
              {concept.exercises.map((ex, idx) => (
                <div
                  key={idx}
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: idx === selectedExercise ? '#fff' : 
                               idx < selectedExercise ? 'rgba(255,255,255,0.7)' : 
                               'rgba(255,255,255,0.3)',
                    border: idx === selectedExercise ? '2px solid #fff' : 'none',
                    boxShadow: idx === selectedExercise ? '0 0 8px rgba(255,255,255,0.5)' : 'none'
                  }}
                  title={`Exercise ${idx + 1}: ${ex.title}`}
                />
              ))}
            </div>
            
            <div style={{ fontSize: '14px', opacity: 0.9 }}>
              Exercise {selectedExercise + 1} of {concept.exercises.length}
            </div>
            <button
              style={{ ...S.btn('rgba(255,255,255,0.2)', '#fff'), padding: '8px 16px', marginTop: '16px' }}
              onClick={() => setMode("concept-select")}
            >
              ← Back
            </button>
          </div>

          <div style={{ padding: '32px' }}>
            {selectedExercise === 0 && (
              <>
                <div style={S.box('rgba(59, 130, 246, 0.1)', 'rgba(59, 130, 246, 0.3)')}>
                  <h3 style={{ margin: '0 0 12px', fontSize: '16px', color: '#1e40af' }}>
                    📖 The Concept
                  </h3>
                  <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7', fontSize: '14px' }}>
                    {concept.concept}
                  </div>
                </div>

                {concept.realWorldAnalogy && (
                  <div style={S.box('rgba(245, 158, 11, 0.1)', 'rgba(245, 158, 11, 0.3)')}>
                    <h3 style={{ margin: '0 0 12px', fontSize: '16px', color: '#b45309' }}>
                      🌍 Real-World Analogy
                    </h3>
                    <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7', fontSize: '14px' }}>
                      {concept.realWorldAnalogy}
                    </div>
                  </div>
                )}

                {concept.memoryAid && (
                  <div style={S.box('rgba(139, 92, 246, 0.1)', 'rgba(139, 92, 246, 0.3)')}>
                    <h3 style={{ margin: '0 0 12px', fontSize: '16px', color: '#7c3aed' }}>
                      🎯 Memory Aid
                    </h3>
                    <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7', fontSize: '14px', fontFamily: 'monospace' }}>
                      {concept.memoryAid}
                    </div>
                  </div>
                )}

                {concept.commonMistakes && (
                  <div style={S.box('rgba(239, 68, 68, 0.1)', 'rgba(239, 68, 68, 0.3)')}>
                    <h3 style={{ margin: '0 0 12px', fontSize: '16px', color: '#b91c1c' }}>
                      ⚠️ Common Mistakes
                    </h3>
                    <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', lineHeight: '1.8' }}>
                      {concept.commonMistakes.map((mistake, idx) => (
                        <li key={idx}>{mistake}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            <div style={S.box('rgba(34, 197, 94, 0.1)', 'rgba(34, 197, 94, 0.3)')}>
              <h3 style={{ margin: '0 0 8px', fontSize: '16px', color: '#047857' }}>
                🎯 Learning Goal
              </h3>
              <div style={{ fontSize: '14px' }}>{exercise.learningGoal}</div>
            </div>

            <h3 style={{ fontSize: '18px', marginTop: '24px', marginBottom: '12px' }}>
              Challenge:
            </h3>
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7', fontSize: '14px', marginBottom: '16px' }}>
              {exercise.description}
            </div>

            {exercise.scaffold && (
              <div style={S.box('rgba(245, 158, 11, 0.05)', 'rgba(245, 158, 11, 0.2)')}>
                <h4 style={{ margin: '0 0 8px', fontSize: '14px', color: '#b45309' }}>
                  🧩 Think:
                </h4>
                <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px', lineHeight: '1.8' }}>
                  {exercise.scaffold.map((hint, idx) => (
                    <li key={idx}>{hint}</li>
                  ))}
                </ul>
              </div>
            )}

            <h4 style={{ fontSize: '16px', marginTop: '24px', marginBottom: '12px' }}>
              Starter Code:
            </h4>
            <pre style={S.code}>{exercise.starter}</pre>

            <h4 style={{ fontSize: '16px', marginTop: '24px', marginBottom: '12px' }}>
              Your Solution:
            </h4>
            <textarea
              style={S.textarea}
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              placeholder="Type your complete code here..."
            />

            <div style={{ marginTop: '24px', marginBottom: '16px' }}>
              <button
                style={S.btn('#10b981', '#fff')}
                onClick={() => {
                  const result = checkCodeConcepts(userCode, exercise);
                  
                  if (result.passed) {
                    setFeedback({ 
                      type: 'success', 
                      message: result.suggestions.join('\n')
                    });
                  } else {
                    setFeedback({ 
                      type: 'warning', 
                      message: '⚠️ Keep working on it!\n\n' + result.suggestions.join('\n')
                    });
                  }
                }}
              >
                ✓ Check My Code
              </button>

              <button
                style={S.btn('#f59e0b', '#fff')}
                onClick={() => setShowSolution(!showSolution)}
              >
                {showSolution ? '🙈 Hide' : '👁️ Show'} Solution
              </button>
              
              <button
                style={S.btn('#6366f1', '#fff')}
                onClick={() => {
                  setFeedback({
                    type: 'info',
                    message: '💡 HINT: ' + (exercise.scaffold ? exercise.scaffold.join('\n• ') : 'Review the concept explanation above')
                  });
                }}
              >
                💡 Get Hint
              </button>
            </div>

            {feedback && (
              <div style={{
                ...S.box(
                  feedback.type === 'success' ? 'rgba(34, 197, 94, 0.1)' : 
                  feedback.type === 'error' ? 'rgba(239, 68, 68, 0.1)' :
                  feedback.type === 'info' ? 'rgba(59, 130, 246, 0.1)' :
                  'rgba(245, 158, 11, 0.1)',
                  feedback.type === 'success' ? 'rgba(34, 197, 94, 0.3)' : 
                  feedback.type === 'error' ? 'rgba(239, 68, 68, 0.3)' :
                  feedback.type === 'info' ? 'rgba(59, 130, 246, 0.3)' :
                  'rgba(245, 158, 11, 0.3)'
                ),
                marginTop: '16px'
              }}>
                <div style={{ fontSize: '14px', fontWeight: '600', whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
                  {feedback.message}
                </div>
              </div>
            )}

            {showSolution && (
              <>
                <div style={S.box('rgba(239, 68, 68, 0.1)', 'rgba(239, 68, 68, 0.3)')}>
                  <h4 style={{ margin: '0 0 12px', fontSize: '16px', color: '#b91c1c' }}>
                    ✓ Complete Solution:
                  </h4>
                  <pre style={S.code}>{exercise.solution}</pre>
                </div>

                {exercise.selfExplain && (
                  <div style={S.box('rgba(139, 92, 246, 0.1)', 'rgba(139, 92, 246, 0.3)')}>
                    <h4 style={{ margin: '0 0 12px', fontSize: '16px', color: '#7c3aed' }}>
                      🤔 Self-Explanation
                    </h4>
                    <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '14px', lineHeight: '1.8' }}>
                      {exercise.selfExplain.map((q, idx) => (
                        <li key={idx}>{q}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            <div style={{
              marginTop: '32px',
              paddingTop: '24px',
              borderTop: '2px solid #e2e8f0',
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <button
                style={S.btn('#6b7280', '#fff')}
                onClick={() => {
                  if (selectedExercise > 0) {
                    setSelectedExercise(selectedExercise - 1);
                    setUserCode("");
                    setShowSolution(false);
                    setFeedback(null);
                  }
                }}
                disabled={selectedExercise === 0}
              >
                ← Previous
              </button>

              <button
                style={S.btn(topic.color, '#fff')}
                onClick={() => {
                  if (selectedExercise < concept.exercises.length - 1) {
                    setSelectedExercise(selectedExercise + 1);
                    setUserCode("");
                    setShowSolution(false);
                    setFeedback(null);
                  } else {
                    // Completing the concept!
                    const newMastered = new Set([...masteredTopics, concept.id]);
                    setMasteredTopics(newMastered);
                    
                    // Show celebration
                    setFeedback({
                      type: 'success',
                      message: `🎉 Congratulations! You've completed "${concept.name}"!\n\n✅ All ${concept.exercises.length} exercises mastered!\n\nKeep up the great work!`
                    });
                    
                    // Navigate back after a moment
                    setTimeout(() => {
                      setMode("concept-select");
                    }, 2000);
                  }
                }}
              >
                {selectedExercise < concept.exercises.length - 1 ? 'Next Exercise →' : '🎉 Complete Concept!'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Exam Cram Mode - Priority Topics Only
  if (mode === "exam-cram") {
    const priorities = getPriorityTopics();
    const completedPriorities = priorities.filter(p => masteredTopics.has(p.conceptId)).length;
    const totalPriorities = priorities.length;
    const cramProgress = Math.round((completedPriorities / totalPriorities) * 100);
    
    return (
      <div style={S.container}>
        <div style={S.card}>
          <div style={{...S.header(), background: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)'}}>
            <h1 style={{ margin: '0 0 8px', fontSize: '32px' }}>
              🔥 Exam Cram Mode
            </h1>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '16px' }}>
              Most-tested complex topics • Fast track to exam readiness
            </p>
            
            <div style={{ marginTop: '16px', fontSize: '14px', opacity: 0.9 }}>
              Progress: {completedPriorities} / {totalPriorities} priority topics completed ({cramProgress}%)
            </div>
            
            <button
              style={{ ...S.btn('rgba(255,255,255,0.2)', '#fff'), padding: '8px 16px', marginTop: '16px' }}
              onClick={() => setMode("menu")}
            >
              ← Back to Menu
            </button>
          </div>

          <div style={{ padding: '32px' }}>
            <div style={S.box('rgba(239, 68, 68, 0.1)', 'rgba(239, 68, 68, 0.3)')}>
              <h3 style={{ margin: '0 0 12px', fontSize: '18px', color: '#b91c1c' }}>
                ⚡ Why These Topics?
              </h3>
              <p style={{ margin: '0 0 16px', fontSize: '14px', lineHeight: '1.8' }}>
                These are the <strong>most commonly tested</strong> and <strong>most complex</strong> concepts.
                Master these and you'll handle 80% of the exam! Each takes 5-10 minutes to review.
              </p>
              
              {completedPriorities > 0 && (
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid rgba(239, 68, 68, 0.2)' }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    <span>Your Exam Cram Progress</span>
                    <span>{cramProgress}%</span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '8px',
                    background: '#fee2e2',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${cramProgress}%`,
                      height: '100%',
                      background: cramProgress === 100 ? '#10b981' : '#ef4444',
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                  {cramProgress === 100 && (
                    <div style={{ 
                      marginTop: '12px', 
                      color: '#10b981', 
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      🎉 All priority topics mastered! You're exam-ready!
                    </div>
                  )}
                </div>
              )}
            </div>

            <div style={{ marginTop: '24px' }}>
              {priorities.map((item, idx) => {
                const concept = item.topic.concepts.find(c => c.id === item.conceptId);
                const isCompleted = masteredTopics.has(item.conceptId);
                
                return (
                  <div key={idx} style={{
                    ...S.box('white', item.topic.color),
                    border: isCompleted ? `3px solid #10b981` : `3px solid ${item.topic.color}`,
                    background: isCompleted ? 'rgba(16, 185, 129, 0.05)' : 'white',
                    marginBottom: '20px',
                    position: 'relative'
                  }}>
                    {isCompleted && (
                      <div style={{
                        position: 'absolute',
                        top: '16px',
                        right: '16px',
                        background: '#10b981',
                        color: 'white',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px',
                        fontWeight: 'bold',
                        boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
                      }}>
                        ✓
                      </div>
                    )}
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div style={{ flex: 1, paddingRight: '50px' }}>
                        <div style={{ fontSize: '12px', color: item.topic.color, fontWeight: '600', marginBottom: '4px' }}>
                          {item.topic.icon} {item.topic.name}
                        </div>
                        <h3 style={{ margin: '0 0 8px', fontSize: '20px', color: '#1f2937' }}>
                          {concept.name}
                          {isCompleted && (
                            <span style={{
                              marginLeft: '8px',
                              fontSize: '14px',
                              color: '#10b981',
                              fontWeight: '600'
                            }}>
                              • Mastered!
                            </span>
                          )}
                        </h3>
                        <div style={{ fontSize: '14px', color: '#ef4444', fontWeight: '600' }}>
                          {item.reason}
                        </div>
                      </div>
                      <button
                        style={{...S.btn(isCompleted ? '#10b981' : item.topic.color, '#fff'), marginRight: 0}}
                        onClick={() => {
                          setSelectedTopic(item.topic.id);
                          setSelectedConcept(item.topic.concepts.findIndex(c => c.id === item.conceptId));
                          setSelectedExercise(0);
                          setMode("learn");
                        }}
                      >
                        {isCompleted ? 'Review ↻' : 'Study Now →'}
                      </button>
                    </div>

                    <div style={{ 
                      background: 'rgba(0,0,0,0.02)', 
                      padding: '16px', 
                      borderRadius: '8px',
                      marginTop: '12px'
                    }}>
                      <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
                        🎯 Quick Review:
                      </div>
                      <div style={{ fontSize: '13px', lineHeight: '1.7', whiteSpace: 'pre-wrap', color: '#4b5563' }}>
                        {concept.concept.split('\n').slice(0, 6).join('\n')}...
                      </div>
                    </div>

                    {concept.memoryAid && (
                      <div style={{ 
                        background: 'rgba(139, 92, 246, 0.05)', 
                        padding: '12px', 
                        borderRadius: '8px',
                        marginTop: '12px',
                        borderLeft: '4px solid #8b5cf6'
                      }}>
                        <div style={{ fontSize: '12px', fontWeight: '600', marginBottom: '4px', color: '#7c3aed' }}>
                          💡 Memory Aid:
                        </div>
                        <div style={{ fontSize: '12px', fontFamily: 'monospace', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                          {concept.memoryAid.split('\n').slice(0, 4).join('\n')}
                        </div>
                      </div>
                    )}

                    {concept.commonMistakes && (
                      <div style={{ marginTop: '12px' }}>
                        <div style={{ fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#dc2626' }}>
                          ⚠️ Top Mistakes:
                        </div>
                        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '12px', lineHeight: '1.7' }}>
                          {concept.commonMistakes.slice(0, 3).map((mistake, i) => (
                            <li key={i}>{mistake}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Cheat Sheet Mode - All Memory Aids at a Glance
  if (mode === "cheat-sheet") {
    return (
      <div style={S.container}>
        <div style={S.card}>
          <div style={{...S.header(), background: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)'}}>
            <h1 style={{ margin: '0 0 8px', fontSize: '32px' }}>
              📋 Quick Reference Cheat Sheet
            </h1>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '16px' }}>
              All memory aids, patterns, and common mistakes in one place
            </p>
            <button
              style={{ ...S.btn('rgba(255,255,255,0.2)', '#fff'), padding: '8px 16px', marginTop: '16px' }}
              onClick={() => setMode("menu")}
            >
              ← Back to Menu
            </button>
          </div>

          <div style={{ padding: '32px' }}>
            {Object.values(TOPICS).map(topic => (
              <div key={topic.id} style={{ marginBottom: '32px' }}>
                <h2 style={{ 
                  fontSize: '24px', 
                  color: topic.color, 
                  marginBottom: '16px',
                  borderBottom: `3px solid ${topic.color}`,
                  paddingBottom: '8px'
                }}>
                  {topic.icon} {topic.name}
                </h2>

                {topic.concepts.map(concept => (
                  <div key={concept.id} style={{ marginBottom: '24px', marginLeft: '16px' }}>
                    <h3 style={{ fontSize: '16px', marginBottom: '12px', color: '#1f2937' }}>
                      • {concept.name}
                    </h3>

                    {concept.memoryAid && (
                      <div style={{
                        ...S.box('rgba(139, 92, 246, 0.05)', 'rgba(139, 92, 246, 0.2)'),
                        marginLeft: '20px',
                        marginBottom: '12px'
                      }}>
                        <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: '#7c3aed' }}>
                          💡 Memory Aid:
                        </div>
                        <pre style={{ 
                          fontSize: '12px', 
                          fontFamily: 'monospace', 
                          margin: 0,
                          whiteSpace: 'pre-wrap',
                          lineHeight: '1.5'
                        }}>
                          {concept.memoryAid}
                        </pre>
                      </div>
                    )}

                    {concept.commonMistakes && concept.commonMistakes.length > 0 && (
                      <div style={{ marginLeft: '20px' }}>
                        <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: '#dc2626' }}>
                          ⚠️ Common Mistakes:
                        </div>
                        <ul style={{ margin: '0 0 8px 0', paddingLeft: '20px', fontSize: '12px', lineHeight: '1.6' }}>
                          {concept.commonMistakes.map((mistake, idx) => (
                            <li key={idx}>{mistake}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}