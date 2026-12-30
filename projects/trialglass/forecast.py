"""Open division baseline for the published seven-quantile CSV schema."""
import sys, csv, json, statistics, math

def predict(studies,tau,noise):
    if not (studies and 0<=tau<=100 and 0<noise<=100):
        raise ValueError("Invalid assumptions")
    den,num=1/9,0
    for y,se in studies:
        if not (-100<=y<=100 and 1e-6<=se<=100): raise ValueError("Invalid study")
        w=1/(se*se+tau*tau)
        num+=w*y
        den+=w
    dist=statistics.NormalDist(num/den,math.sqrt(1/den+tau*tau+noise*noise))
    return [dist.inv_cdf(q) for q in (.025,.10,.25,.50,.75,.90,.975)]
if __name__=="__main__":
    with open(sys.argv[1],encoding="utf-8-sig",newline="") as f:
        ids=[row["question_id"] for row in csv.DictReader(f)]
    if not ids or "" in ids or len(ids)!=len(set(ids)): raise ValueError("Missing or duplicate ID")
    with open(sys.argv[2],encoding="utf-8") as f: priors=json.load(f)
    rows=[[i,*predict(**priors[i])] for i in ids]
    with open(sys.argv[3],"x",newline="",encoding="utf-8") as f:
        writer=csv.writer(f)
        writer.writerow("question_id q025 q10 q25 q50 q75 q90 q975".split())
        writer.writerows(rows)
