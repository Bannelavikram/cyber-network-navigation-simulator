function DFS(graph,start,target){


    let visited=new Set();

    let path=[];



    function search(node){


        visited.add(node);

        path.push(node);



        if(node===target)
            return true;



        for(let item of graph.getNeighbors(node)){


            if(!visited.has(item.node)){


                if(search(item.node))
                    return true;


            }


        }



        path.pop();

        return false;


    }



    search(start);



    return path;


}



export default DFS;