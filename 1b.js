var list = [3, 'a', 'a', 'a', 2, 3, 'a', 3, 'a', 2, 4, 9, 3]; 
var mt=0;var item;
var map = {}

for(let i=0;i<list.length;i++){
    map[list[i]]=map[list[i]]==undefined?1:map[list[i]]+1;
    
}
for(let key in map){
    if(map[key]>mt){
        mt=map[key];item=key;
    }
}
console.log(item+" "+mt);
