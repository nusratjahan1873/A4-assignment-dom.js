let interviewList=[];
let rejectedList=[];


let total = document.getElementById('total');
let interviewCount = document.getElementById('interviewCount');
let rejectedCount = document.getElementById('rejectedCount');




const allFilterBtn = document.getElementById('all-filter-btn')
const interviewFilterBtn = document.getElementById('interview-filter-btn')
const rejectedFilterBtn = document.getElementById('rejected-filter-btn')


const allCardSection = document.getElementById('allCards');
 const mainContainer = document.querySelector('main');
 const filterSection = document.getElementById('filtered-section')


 function calculateCount(){
    total.innerText = allCardSection.children.length  
    interviewCount.innerText= interviewList.length
    rejectedCount.innerText = rejectedList.length
}
  function toggleStyle(id){
    allFilterBtn.classList.remove('bg-blue-600', 'text-white')
    interviewFilterBtn.classList.remove('bg-blue-600', 'text-white')
    rejectedFilterBtn.classList.remove('bg-blue-600', 'text-white')

    allFilterBtn.classList.add('bg-white', 'text-black')
    interviewFilterBtn.classList.add('bg-white', 'text-black')
    rejectedFilterBtn.classList.add('bg-white', 'text-black')
    
     console.log(id);

     const selected = document.getElementById(id)
     console.log(selected);

     selected.classList.remove('bg-white', 'text-black')
     selected.classList.add('bg-blue-600', 'text-white');
}
