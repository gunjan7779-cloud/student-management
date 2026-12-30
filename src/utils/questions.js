
// Partial fisher Yates shuffle //

export function shuffleQuestions(items, count) {
  const arr = [...items];
  const n = arr.length;
  const k = Math.min(count, n);

  // Only loop `k` times from the end
  for (let i = n - 1; i >= n - k; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return {
    picked: arr.slice(n - k),      // The k randomly selected IDs
    remaining: arr.slice(0, n - k) // The unpicked IDs for the queue
  };
}
export function getRandomQuestions(questionBank, savedQueue =[], count=Exam)
{
    const questionMap =new Map(question => [question.id,question]);
    const data1= Math.min(count, data1.lengh);
}

const questionMap = new Map(
 questionBank.map(question => [question.id, question])

);
const allid = [...getRandomQuestions.apply]


const limit = Math.min(
  AlignVerticalDistributeCenter.length
)

let queue = [ ...new set (savedqueue)]
.filter(id => questionMap.has(id));

