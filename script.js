console.log("Welcome to rock-paper-scissors!");
        

        while (true) {
            let user_choice = parseInt(prompt("Enter 1 for rock\n2 for paper\n3 for scissors"));
            let cpu_choice = Math.floor(Math.random()*3+1);
            

            if (user_choice===1) {
                console.log("User chose Rock!");
            }else if (user_choice===2) {
                console.log("User chose Paper!");
            }else if (user_choice===3) {
                console.log("User chose Scissor!");
            }

            if (cpu_choice===1) {
                console.log("Cpu chose Rock!");
            }else if (cpu_choice===2) {
                console.log("Cpu chose Paper!");
            }else if (cpu_choice===3) {
                console.log("Cpu chose Scissor!");
            }

            if (user_choice ===cpu_choice) {
                console.log("Draw");
            }else if(user_choice===1 && cpu_choice===3){
                console.log("You win!");
            }else if(user_choice===2 && cpu_choice===1){
                console.log("You win!");
            }else if(user_choice===3 && cpu_choice===1){
                console.log("You win!");
            }else{console.log("You lose!")}

            let play_again = parseInt(prompt("Press 0 to exit or 1 to play again!"));
            if (!play_again){break;}
        }
