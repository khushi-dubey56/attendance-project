
          const button = document.getElementById("add-student");
          button.addEventListener("click", addstudent);
          
          const arr = [];
          function addstudent(){  
            
            const student = document.getElementById("student-name");
            if(student.value === ""){
              alert("heyyyy please enter a name");
              return;
            }
            const studentlist = document.getElementById("student-list");
            const listitem = document.createElement("li");
            const names = listitem.textContent = student.value;
            studentlist.appendChild(listitem);
            arr.push({
              "studentname": student.value,
              "status" : "pending",
      
            })
            fetch('http://localhost:3000/addstudents' ,{
              method : 'POST',
              headers : {'Content-Type' : 'application/json'},
              body : JSON.stringify({studentname : student.value})    
              })

            const status = document.createElement("button");
            status.textContent = "present";
            
            listitem.appendChild(status);
            studentlist.appendChild(listitem);
            status.addEventListener("click", function(){
              listitem.style.backgroundColor = "lightgreen";
              status2.style.display = "none";
              status.style.display = "none";
              const found = arr.find( s => s.studentname ==  names);
                found.status = "present";
              
            })
            const status2 = document.createElement("button");
            status2.textContent = " absent";
            listitem.appendChild(status2);
            studentlist.appendChild(listitem);
            status2.addEventListener("click", function(){
              listitem.style.backgroundColor = "lightcoral";
              status.style.display = "none";
              status2.style.display = "none";
              const found = arr.find(s => s.studentname == names);
                found.status = "absent";
            });
           
            
            student.value = " ";
            const count = document.getElementById("student-list");
            const totalstudents = document.getElementById("length");
            totalstudents.textContent  = count.children.length;
            
          }
          
        

        