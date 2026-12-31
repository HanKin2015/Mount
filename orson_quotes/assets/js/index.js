let soul = [
'爸爸，爸爸，他是谁呀？我说不认识啊！他说他是不是叫爷爷啊。',
'你只找到了一个，要继续加油哦。',
'奶奶说，要好好吃饭。',
'表扬爷爷，表扬奶奶。',
'奶奶不要吃了，再吃就没有了。',
'妈妈打好热水准备泡脚，同同说，妈妈，你的脚臭吗？',
'同同你要好好吃饭，同同说，我今天要把饭吃完。',
'2021年12月01日，红枣、菊花、热水、枸杞、白糖。'
];

function randomSoul(){
	document.getElementsByTagName('article')[0].innerHTML = soul[Math.floor(Math.random() * soul.length)].replace(/\*\*(.*?)\*\*/g,'<mark>$1</mark>');
	document.getElementsByTagName('section')[0].className = 'border-' + randomNumBoth(1,6);
}

