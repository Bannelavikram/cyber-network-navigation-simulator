function BFS(graph, start, target) {


    let queue = [start];

    let visited = new Set();

    let parent = {};


    visited.add(start);



    while(queue.length){


        let current = queue.shift();



        if(current === target)
            break;



        for(let item of graph.getNeighbors(current)){


            if(!visited.has(item.node)){


                visited.add(item.node);

                parent[item.node] = current;

                queue.push(item.node);


            }

        }

    }



    return createPath(parent,start,target);

}



function createPath(parent,start,target){


    let path=[];

    let current=target;



    while(current){

        path.unshift(current);


        if(current===start)
            break;


        current=parent[current];

    }



    return path[0]===start ? path : [];


}



export default BFS;