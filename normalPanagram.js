function isPanagram(sentence){
    sentence = sentence.toLowerCase();
    let alphabets = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
    let panagram = true;
    for(let i = 0; i < alphabets.length; i++){
        if(!sentence.includes(alphabets[i])){
           panagram = false; 
    }
}
if(panagram){
    console.log("It is a panagram")
}else{
    console.log("It is not a panagram")
}
}

isPanagram("the brown fox jumps quickly over the lazy dog")
isPanagram("hello world")
isPanagram("123@$#")