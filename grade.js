// საგამოცდო შეფასება 
  const score = 97;
  let grade;
  
  if (score >= 91) {
    grade = 'A';
  } else if (score >= 81) {
    grade = 'B';
  } else if (score >= 71) {
    grade = 'C';
  } else if (score >= 61) {
    grade = 'D';
  } else if (score >= 51) {
    grade = 'E';
  } else if (score >= 0) {
    grade = 'F';
  }
  

  // ternary ----- გამსვლელი ქულა: 51
  const result = score >= 51 ? "passed" : "not passed";
  
  // შეტყობინების გამოტანა if-else
  console.log(`ქულა: ${score} | შეფასება: ${grade} | სტატუსი: ${result}`);

  // შეტყობინების გამოტანა switch ----- შეფასება მოკლე შეტყობინებით
  switch (grade) {
    case 'A':
      console.log("შეტყობინება: ბრწყინვალე შედეგია!");
      break;
    case 'B':
      console.log("შეტყობინება: ძალიან კარგია!");
      break;
    case 'C':
      console.log("შეტყობინება: კარგი შედეგია.");
      break;
    case 'D':
      console.log("შეტყობინება: დამაკმაყოფილებელია.");
      break;
    case 'E':
      console.log("შეტყობინება: საკმარისია ჩასაბარებლად.");
      break;
    case 'F':
      console.log("შეტყობინება: სამწუხაროდ, ვერ ჩააბარეთ.");
      break;
    default:
  }
  
