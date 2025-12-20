const form = document.querySelector('.quiz-form')
const result=document.querySelector('.result')
const correctAnswer=["spongebop","spongebop","spongebop","spongebop","spongebop"];
const question=document.querySelectorAll(".question");
form.addEventListener("submit",event=>{
    event.preventDefault();
   const userAnswers=[form.q1.value,form.q2.value,form.q3.value,form.q4.value,form.q5.value];
   score=0;
   userAnswers.forEach((answer,idx)=>{
    if(answer===correctAnswer[idx]){
        score+=1;
        question[idx].classList.add("correct");
    }else {
        question[idx].classList.add("wrong");
    }
   });
   console.log(score);
   scrollTo(0,0);
   result.querySelector('p').textContent="You Scored "+score+'/5';
   result.classList.remove('hide');

});

function tryAgin(){
    location.reload();
}