// export const QUESTIONS_PER_EXAM = 10;

// // Fisher-Yates Shuffle Algorithm
// export function shuffleQuestions(items) {
//   const shuffled = [...items];

//   for (let i = shuffled.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));  //here 0 thi 1 karta nani value decimal ma ape than int ma covert kre che//
//     [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
//   }

//   return shuffled;
// }



// // Random Question Selection
// export function getRandomQuestions(questionBank, savedQueue = [], count = QUESTIONS_PER_EXAM) { //count ketla  questions pasand karvana , default 10//
//   const questionMap = new Map(questionBank.map(question => [question.id, question]));

//   const allIds = [...questionMap.keys()]; // here key atle badha question mathi id medvase //
//   const limit = Math.min(count, allIds.length);

//   let queue = [...new Set(savedQueue)].filter(id => questionMap.has(id)); //Remove Duplicate and Invalid Ids// //and new Set() duplicate IDs remove kare chr// 
// //filter() અને has() invalid questions remove kare che//
//   const selectedIds = queue.splice(0, limit);

//   // Start new cycle when available questions are exhausted
//   if (selectedIds.length < limit) {
//     const newQueue = shuffleQuestions(allIds);
//     const selectedSet = new Set(selectedIds); //set no upyog fast look up mate chr //

//     const available = newQueue.filter(id => !selectedSet.has(id));  //ex like ava ma 1,2,3,4,5, //
//     const required = limit - selectedIds.length;  // jaruri chr 4 value //
//     const newIds = available.slice(0, required);  // 1,2,3,4 lese 4 j//

//     selectedIds.push(...newIds); // aa banne no upyog karine all question thsse //

//     const newSelectedSet = new Set(newIds); 
//     queue = newQueue.filter(id => !newSelectedSet.has(id));
//   }
// // ano upyog aa che ke je baki che ane add karse 
//   return {
//     selectedQuestions: selectedIds.map(id => questionMap.get(id)),
//     remainingQueue: queue
//   };
// }

// // Restore saved examination questions ano upyog aa che ke chalu hoy page refresh karetyare agau na question restore na thay che aa ate//
// export function restoreQuestions(questionBank, questionIds) {
//   const questionMap = new Map(questionBank.map(question => [question.id, question]));

//   return questionIds.map(id => questionMap.get(id)).filter(Boolean);
// }


export const QUESTIONS_PER_EXAM = 10;

export function partialFisherYates(items, count) {

  const pool = [...items];

  const limit = Math.min(
    pool.length,
    Math.max(0, Math.trunc(count) || 0)
  );

  for (let i = 0; i < limit; i++) {

    const j = i + Math.floor(
      Math.random() * (pool.length - i)
    );

    [pool[i], pool[j]] = [pool[j], pool[i]];
  }



  return {
    selected: pool.slice(0, limit),
    remaining: pool.slice(limit)
  };
}


export function getRandomQuestions(
  questionBank,
  savedQueue = [],
  count = QUESTIONS_PER_EXAM
) {

  const questionMap = new Map(
    questionBank.map(question => [question.id, question])
  );

  const allIds = [...questionMap.keys()];

  const limit = Math.min(
    allIds.length,
    Math.max(0, Math.trunc(count) || 0)
  );

  const queue = [...new Set(savedQueue)]
    .filter(id => questionMap.has(id));

  const {
    selected: selectedIds,
    remaining
  } = partialFisherYates(queue, limit);

  let remainingQueue = remaining;

  if (selectedIds.length < limit) {

    const selectedSet = new Set(selectedIds);

    const available = allIds.filter(
      id => !selectedSet.has(id)
    );

    const required = limit - selectedIds.length;

    const next = partialFisherYates(
      available,
      required
    );

    remainingQueue = [
      ...next.remaining,
      ...selectedIds
    ];

    selectedIds.push(...next.selected);
  }

  return {
    selectedQuestions: selectedIds.map(
      id => questionMap.get(id)
    ),
    remainingQueue
  };
}


export function restoreQuestions(
  questionBank,
  questionIds
) {

  const questionMap = new Map(
    questionBank.map(question => [question.id, question])
  );

  return questionIds
    .map(id => questionMap.get(id))
    .filter(Boolean);
}