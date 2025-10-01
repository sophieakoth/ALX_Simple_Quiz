function checkAnswer (){

    //Identify the Correct Answer
    let correctAnswer ="4";
    //Retrieve the User's Answer
    let selectedOption = document.querySelector('input[name="quiz"]:checked');
   let  userAnswer=selectedOption ? selectedOption.value:null;
 //Compare the User's answer with the correct answer
   if (userAnswer === correctAnswer){
    feedback.textContent ="Correct! Well done.";

   }else{
    feedback.textContent ="That's incorrect. Try again!";
   }

   document.getElementById("submit-answer").addEventListener("click",checkAnswer);
}
